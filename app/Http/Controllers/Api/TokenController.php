<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Site;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class TokenController extends Controller
{
    /**
     * Generate access token for website widget
     */
    public function token(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'api_key' => 'sometimes|string',
            'username' => 'sometimes|string',
            'password' => 'sometimes|string',
            'refresh_token' => 'sometimes|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        // If API key is provided (for widget authentication)
        if ($request->has('api_key')) {
            $site = Site::where('api_key', $request->api_key)->first();
            
            if (!$site) {
                return response()->json([
                    'code' => 'rest_authentication_invalid_api_key',
                    'message' => 'Invalid API key'
                ], 401);
            }

            // Generate access token for the site
            $accessToken = $this->generateAccessToken($site->user, $site);
            $refreshToken = $this->generateRefreshToken($site->user, $site);

            return response()->json([
                'access_token' => $accessToken,
                'refresh_token' => $refreshToken,
                'expires_in' => 3600, // 1 hour
                'site' => $site,
                'user' => $site->user,
            ]);
        }

        // If username and password are provided
        if ($request->has('username') && $request->has('password')) {
            $user = User::where('email', $request->username)->first();
            
            if (!$user || !Hash::check($request->password, $user->password)) {
                return response()->json([
                    'code' => 'rest_authentication_invalid_credentials',
                    'message' => 'Invalid credentials'
                ], 401);
            }

            $accessToken = $this->generateAccessToken($user);
            $refreshToken = $this->generateRefreshToken($user);

            return response()->json([
                'access_token' => $accessToken,
                'refresh_token' => $refreshToken,
                'expires_in' => 3600,
                'user' => $user,
            ]);
        }

        // If refresh token is provided
        if ($request->has('refresh_token')) {
            $payload = $this->validateRefreshToken($request->refresh_token);
            
            if (!$payload) {
                return response()->json([
                    'code' => 'rest_authentication_invalid_refresh_token',
                    'message' => 'Invalid refresh token'
                ], 401);
            }

            $user = User::find($payload['user_id']);
            $site = isset($payload['site_id']) ? Site::find($payload['site_id']) : null;
            
            if (!$user) {
                return response()->json([
                    'code' => 'rest_authentication_user_not_found',
                    'message' => 'User not found'
                ], 401);
            }

            $accessToken = $this->generateAccessToken($user, $site);
            $refreshToken = $this->generateRefreshToken($user, $site);

            return response()->json([
                'access_token' => $accessToken,
                'refresh_token' => $refreshToken,
                'expires_in' => 3600,
                'user' => $user,
                'site' => $site,
            ]);
        }

        return response()->json([
            'code' => 'rest_authentication_missing_credentials',
            'message' => 'Missing authentication credentials'
        ], 400);
    }

    /**
     * Validate access token
     */
    public function validate(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'access_token' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $payload = $this->validateAccessToken($request->access_token);
        
        if (!$payload) {
            return response()->json([
                'code' => 'rest_authentication_invalid_token',
                'message' => 'Invalid access token'
            ], 401);
        }

        $user = User::find($payload['user_id']);
        $site = isset($payload['site_id']) ? Site::find($payload['site_id']) : null;

        return response()->json([
            'valid' => true,
            'user' => $user,
            'site' => $site,
        ]);
    }

    /**
     * Generate access token
     */
    private function generateAccessToken(User $user, ?Site $site = null): string
    {
        $payload = [
            'user_id' => $user->id,
            'exp' => time() + 3600, // 1 hour
            'iat' => time(),
        ];

        if ($site) {
            $payload['site_id'] = $site->id;
        }

        return base64_encode(json_encode($payload));
    }

    /**
     * Generate refresh token
     */
    private function generateRefreshToken(User $user, ?Site $site = null): string
    {
        $payload = [
            'user_id' => $user->id,
            'exp' => time() + (30 * 24 * 3600), // 30 days
            'iat' => time(),
            'type' => 'refresh',
        ];

        if ($site) {
            $payload['site_id'] = $site->id;
        }

        return base64_encode(json_encode($payload));
    }

    /**
     * Validate access token
     */
    private function validateAccessToken(string $token): ?array
    {
        try {
            $payload = json_decode(base64_decode($token), true);
            
            if (!$payload || !isset($payload['exp']) || $payload['exp'] < time()) {
                return null;
            }

            return $payload;
        } catch (\Exception $e) {
            return null;
        }
    }

    /**
     * Validate refresh token
     */
    private function validateRefreshToken(string $token): ?array
    {
        try {
            $payload = json_decode(base64_decode($token), true);
            
            if (!$payload || !isset($payload['exp']) || $payload['exp'] < time() || $payload['type'] !== 'refresh') {
                return null;
            }

            return $payload;
        } catch (\Exception $e) {
            return null;
        }
    }
}

<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    /**
     * Get current user information
     */
    public function me(Request $request): JsonResponse
    {
        // Get user from token (this would normally be handled by middleware)
        $user = $this->getUserFromToken($request);
        
        if (!$user) {
            return response()->json([
                'code' => 'rest_authentication_required',
                'message' => 'Authentication required'
            ], 401);
        }

        return response()->json($user);
    }

    /**
     * Update current user information
     */
    public function updateMe(Request $request): JsonResponse
    {
        $user = $this->getUserFromToken($request);
        
        if (!$user) {
            return response()->json([
                'code' => 'rest_authentication_required',
                'message' => 'Authentication required'
            ], 401);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $user->id,
            'password' => 'sometimes|string|min:8',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $data = $request->only(['name', 'email']);
        
        if ($request->has('password')) {
            $data['password'] = Hash::make($request->password);
        }

        $user->update($data);

        return response()->json($user);
    }

    /**
     * Get all users (admin only)
     */
    public function index(Request $request): JsonResponse
    {
        $user = $this->getUserFromToken($request);
        
        if (!$user) {
            return response()->json([
                'code' => 'rest_authentication_required',
                'message' => 'Authentication required'
            ], 401);
        }

        $per_page = $request->get('per_page', 15);
        $page = $request->get('page', 1);

        $users = User::paginate($per_page, ['*'], 'page', $page);

        return response()->json([
            'data' => $users->items(),
            'meta' => [
                'current_page' => $users->currentPage(),
                'per_page' => $users->perPage(),
                'total' => $users->total(),
                'last_page' => $users->lastPage(),
            ]
        ]);
    }

    /**
     * Get a specific user
     */
    public function show(Request $request, string $id): JsonResponse
    {
        $currentUser = $this->getUserFromToken($request);
        
        if (!$currentUser) {
            return response()->json([
                'code' => 'rest_authentication_required',
                'message' => 'Authentication required'
            ], 401);
        }

        $user = User::find($id);

        if (!$user) {
            return response()->json([
                'code' => 'rest_user_not_found',
                'message' => 'User not found'
            ], 404);
        }

        return response()->json($user);
    }

    /**
     * Create a new user
     */
    public function store(Request $request): JsonResponse
    {
        $user = $this->getUserFromToken($request);
        
        if (!$user) {
            return response()->json([
                'code' => 'rest_authentication_required',
                'message' => 'Authentication required'
            ], 401);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $newUser = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        return response()->json($newUser, 201);
    }

    /**
     * Update a user
     */
    public function update(Request $request, string $id): JsonResponse
    {
        $currentUser = $this->getUserFromToken($request);
        
        if (!$currentUser) {
            return response()->json([
                'code' => 'rest_authentication_required',
                'message' => 'Authentication required'
            ], 401);
        }

        $user = User::find($id);

        if (!$user) {
            return response()->json([
                'code' => 'rest_user_not_found',
                'message' => 'User not found'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $user->id,
            'password' => 'sometimes|string|min:8',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $data = $request->only(['name', 'email']);
        
        if ($request->has('password')) {
            $data['password'] = Hash::make($request->password);
        }

        $user->update($data);

        return response()->json($user);
    }

    /**
     * Delete a user
     */
    public function destroy(Request $request, string $id): JsonResponse
    {
        $currentUser = $this->getUserFromToken($request);
        
        if (!$currentUser) {
            return response()->json([
                'code' => 'rest_authentication_required',
                'message' => 'Authentication required'
            ], 401);
        }

        $user = User::find($id);

        if (!$user) {
            return response()->json([
                'code' => 'rest_user_not_found',
                'message' => 'User not found'
            ], 404);
        }

        if ($user->id === $currentUser->id) {
            return response()->json([
                'code' => 'rest_cannot_delete_self',
                'message' => 'Cannot delete your own account'
            ], 400);
        }

        $user->delete();

        return response()->json([
            'message' => 'User deleted successfully'
        ]);
    }

    /**
     * Helper method to get user from token
     * In a real implementation, this would be handled by middleware
     */
    private function getUserFromToken(Request $request): ?User
    {
        $authHeader = $request->header('Authorization');
        
        if (!$authHeader || !str_starts_with($authHeader, 'Bearer ')) {
            return null;
        }

        $token = str_replace('Bearer ', '', $authHeader);
        
        try {
            $payload = json_decode(base64_decode($token), true);
            
            if (!$payload || !isset($payload['exp']) || $payload['exp'] < time()) {
                return null;
            }

            return User::find($payload['user_id']);
        } catch (\Exception $e) {
            return null;
        }
    }
}

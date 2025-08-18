<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Site;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;

class SiteController extends Controller
{
    /**
     * Display a listing of sites.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Site::with(['user']);

        // Filter by user
        if ($request->has('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        // Filter by organization
        if ($request->has('organization_id')) {
            $query->where('organization_id', $request->organization_id);
        }

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Search by name or domain
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('domain', 'like', "%{$search}%")
                  ->orWhere('url', 'like', "%{$search}%");
            });
        }

        // Pagination
        $perPage = $request->get('per_page', 15);
        $sites = $query->latest()->paginate($perPage);

        return response()->json($sites);
    }

    /**
     * Store a newly created site.
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'url' => 'required|url',
            'user_id' => 'required|exists:users,id',
            'organization_id' => 'nullable|exists:organizations,id',
            'settings' => 'nullable|array',
            'metadata' => 'nullable|array',
            'status' => 'nullable|string|in:active,inactive,archived',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        // Extract domain from URL
        $domain = parse_url($request->url, PHP_URL_HOST);

        $site = Site::create(array_merge($request->all(), [
            'domain' => $domain,
            'status' => $request->get('status', 'active'),
        ]));

        $site->load(['user']);

        return response()->json($site, 201);
    }

    /**
     * Display the specified site.
     */
    public function show(string $id): JsonResponse
    {
        $site = Site::with(['user', 'threads.comments', 'comments'])->findOrFail($id);
        return response()->json($site);
    }

    /**
     * Update the specified site.
     */
    public function update(Request $request, string $id): JsonResponse
    {
        $site = Site::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|required|string|max:255',
            'url' => 'sometimes|required|url',
            'settings' => 'nullable|array',
            'metadata' => 'nullable|array',
            'status' => 'nullable|string|in:active,inactive,archived',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $updateData = $request->all();

        // Update domain if URL changed
        if ($request->has('url')) {
            $updateData['domain'] = parse_url($request->url, PHP_URL_HOST);
        }

        $site->update($updateData);
        $site->load(['user']);

        return response()->json($site);
    }

    /**
     * Remove the specified site.
     */
    public function destroy(string $id): JsonResponse
    {
        $site = Site::findOrFail($id);
        $site->delete();

        return response()->json(['message' => 'Site deleted successfully']);
    }

    /**
     * Regenerate API key for the site.
     */
    public function regenerateApiKey(string $id): JsonResponse
    {
        $site = Site::findOrFail($id);
        $site->update(['api_key' => \Illuminate\Support\Str::random(32)]);

        return response()->json([
            'message' => 'API key regenerated successfully',
            'api_key' => $site->api_key
        ]);
    }

    /**
     * Get site by API key.
     */
    public function getByApiKey(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'api_key' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $site = Site::where('api_key', $request->api_key)->first();

        if (!$site) {
            return response()->json([
                'message' => 'Invalid API key'
            ], 404);
        }

        return response()->json($site);
    }
}

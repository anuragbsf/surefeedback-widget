<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CommentThread;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;

class CommentThreadController extends Controller
{
    /**
     * Display a listing of comment threads.
     */
    public function index(Request $request): JsonResponse
    {
        $query = CommentThread::with(['comments', 'site', 'user']);

        // Filter by site
        if ($request->has('site_id')) {
            $query->where('site_id', $request->site_id);
        }

        // Filter by page URL
        if ($request->has('page_url')) {
            $query->where('page_url', $request->page_url);
        }

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Pagination
        $perPage = $request->get('per_page', 15);
        $threads = $query->latest()->paginate($perPage);

        return response()->json($threads);
    }

    /**
     * Store a newly created comment thread.
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'site_id' => 'required|exists:sites,id',
            'user_id' => 'required|exists:users,id',
            'page_url' => 'required|url',
            'page_title' => 'nullable|string',
            'element_selector' => 'nullable|string',
            'element_xpath' => 'nullable|string',
            'position_x' => 'nullable|numeric',
            'position_y' => 'nullable|numeric',
            'status' => 'nullable|string|in:active,resolved,archived',
            'priority' => 'nullable|string|in:low,medium,high,critical',
            'metadata' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $thread = CommentThread::create(array_merge($request->all(), [
            'status' => $request->get('status', 'active'),
            'priority' => $request->get('priority', 'medium'),
        ]));

        $thread->load(['comments', 'site', 'user']);

        return response()->json($thread, 201);
    }

    /**
     * Display the specified comment thread.
     */
    public function show(string $id): JsonResponse
    {
        $thread = CommentThread::with(['comments.user', 'site', 'user'])->findOrFail($id);
        return response()->json($thread);
    }

    /**
     * Update the specified comment thread.
     */
    public function update(Request $request, string $id): JsonResponse
    {
        $thread = CommentThread::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'page_title' => 'nullable|string',
            'element_selector' => 'nullable|string',
            'element_xpath' => 'nullable|string',
            'position_x' => 'nullable|numeric',
            'position_y' => 'nullable|numeric',
            'status' => 'nullable|string|in:active,resolved,archived',
            'priority' => 'nullable|string|in:low,medium,high,critical',
            'metadata' => 'nullable|array',
            'resolved_by' => 'nullable|exists:users,id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $updateData = $request->all();

        // If status is being set to resolved and resolved_at is not set
        if ($request->status === 'resolved' && !$thread->resolved_at) {
            $updateData['resolved_at'] = now();
        }

        // If status is being changed from resolved to something else
        if ($request->status !== 'resolved' && $thread->resolved_at) {
            $updateData['resolved_at'] = null;
            $updateData['resolved_by'] = null;
        }

        $thread->update($updateData);
        $thread->load(['comments', 'site', 'user']);

        return response()->json($thread);
    }

    /**
     * Remove the specified comment thread.
     */
    public function destroy(string $id): JsonResponse
    {
        $thread = CommentThread::findOrFail($id);
        $thread->delete();

        return response()->json(['message' => 'Thread deleted successfully']);
    }

    /**
     * Get threads for a specific site.
     */
    public function getBySite(Request $request, string $siteId): JsonResponse
    {
        $query = CommentThread::where('site_id', $siteId)->with(['comments', 'user']);
        
        // Filter by page URL
        if ($request->has('page_url')) {
            $query->where('page_url', $request->page_url);
        }

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Pagination
        $perPage = $request->get('per_page', 15);
        $threads = $query->latest()->paginate($perPage);

        return response()->json($threads);
    }
}

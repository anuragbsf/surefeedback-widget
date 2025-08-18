<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Comment;
use App\Models\CommentThread;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;

class CommentController extends Controller
{
    /**
     * Display a listing of comments.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Comment::with(['user', 'thread', 'site']);

        // Filter by thread
        if ($request->has('thread_id')) {
            $query->where('thread_id', $request->thread_id);
        }

        // Filter by site
        if ($request->has('site_id')) {
            $query->where('site_id', $request->site_id);
        }

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Pagination
        $perPage = $request->get('per_page', 15);
        $comments = $query->latest()->paginate($perPage);

        return response()->json($comments);
    }

    /**
     * Store a newly created comment.
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'thread_id' => 'required|exists:comment_threads,id',
            'content' => 'required|string',
            'user_id' => 'required|exists:users,id',
            'site_id' => 'required|exists:sites,id',
            'type' => 'nullable|string',
            'page_url' => 'nullable|url',
            'page_title' => 'nullable|string',
            'element_anchor' => 'nullable|array',
            'browser_info' => 'nullable|array',
            'device_info' => 'nullable|array',
            'metadata' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $comment = Comment::create($request->all());
        $comment->load(['user', 'thread', 'site']);

        return response()->json($comment, 201);
    }

    /**
     * Display the specified comment.
     */
    public function show(string $id): JsonResponse
    {
        $comment = Comment::with(['user', 'thread', 'site', 'replies'])->findOrFail($id);
        return response()->json($comment);
    }

    /**
     * Update the specified comment.
     */
    public function update(Request $request, string $id): JsonResponse
    {
        $comment = Comment::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'content' => 'sometimes|required|string',
            'status' => 'sometimes|string',
            'metadata' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $comment->update($request->all());
        $comment->load(['user', 'thread', 'site']);

        return response()->json($comment);
    }

    /**
     * Remove the specified comment.
     */
    public function destroy(string $id): JsonResponse
    {
        $comment = Comment::findOrFail($id);
        $comment->delete();

        return response()->json(['message' => 'Comment deleted successfully']);
    }

    /**
     * Get comments for a specific thread.
     */
    public function getByThread(Request $request, string $threadId): JsonResponse
    {
        $thread = CommentThread::findOrFail($threadId);
        
        $query = $thread->comments()->with(['user', 'replies']);
        
        // Pagination
        $perPage = $request->get('per_page', 15);
        $comments = $query->latest()->paginate($perPage);

        return response()->json($comments);
    }

    /**
     * Create a comment for a specific thread.
     */
    public function createForThread(Request $request, string $threadId): JsonResponse
    {
        $thread = CommentThread::findOrFail($threadId);
        
        $validator = Validator::make($request->all(), [
            'content' => 'required|string',
            'user_id' => 'required|exists:users,id',
            'type' => 'nullable|string',
            'metadata' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $commentData = array_merge($request->all(), [
            'thread_id' => $threadId,
            'site_id' => $thread->site_id,
        ]);

        $comment = Comment::create($commentData);
        $comment->load(['user', 'thread', 'site']);

        return response()->json($comment, 201);
    }

    /**
     * Get comments for a specific site.
     */
    public function getBySite(Request $request, string $siteId): JsonResponse
    {
        $query = Comment::where('site_id', $siteId)->with(['user', 'thread']);
        
        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Pagination
        $perPage = $request->get('per_page', 15);
        $comments = $query->latest()->paginate($perPage);

        return response()->json($comments);
    }
}

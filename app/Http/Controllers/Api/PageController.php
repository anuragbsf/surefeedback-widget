<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Page;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;

class PageController extends Controller
{
    /**
     * Display a listing of pages.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Page::with(['website', 'threads']);

        // Filter by website/site
        if ($request->has('parent_id')) {
            $query->where('parent_id', $request->parent_id);
        }

        // Filter by approval status
        if ($request->has('approved')) {
            $query->where('approved', $request->approved);
        }

        // Search by title or URL
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('url', 'like', "%{$search}%");
            });
        }

        // Pagination
        $perPage = $request->get('per_page', 15);
        $pages = $query->latest()->paginate($perPage);

        return response()->json($pages);
    }

    /**
     * Store a newly created page.
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'parent_id' => 'required|exists:sites,id',
            'title' => 'required|string|max:255',
            'url' => 'required|url',
            'approved' => 'nullable|boolean',
            'metadata' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $page = Page::create($request->all());
        $page->load(['website', 'threads']);

        return response()->json($page, 201);
    }

    /**
     * Display the specified page.
     */
    public function show(string $id): JsonResponse
    {
        $page = Page::with(['website', 'threads.comments'])->findOrFail($id);
        return response()->json($page);
    }

    /**
     * Update the specified page.
     */
    public function update(Request $request, string $id): JsonResponse
    {
        $page = Page::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|required|string|max:255',
            'url' => 'sometimes|required|url',
            'approved' => 'nullable|boolean',
            'approved_by' => 'nullable|exists:users,id',
            'metadata' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $updateData = $request->all();

        // If approved status is being set to true
        if ($request->approved === true && !$page->approved) {
            $updateData['approval_date'] = now();
        }

        // If approved status is being set to false
        if ($request->approved === false && $page->approved) {
            $updateData['approval_date'] = null;
            $updateData['approved_by'] = null;
        }

        $page->update($updateData);
        $page->load(['website', 'threads']);

        return response()->json($page);
    }

    /**
     * Remove the specified page.
     */
    public function destroy(string $id): JsonResponse
    {
        $page = Page::findOrFail($id);
        $page->delete();

        return response()->json(['message' => 'Page deleted successfully']);
    }

    /**
     * Get pages for a specific website.
     */
    public function getByWebsite(Request $request, string $websiteId): JsonResponse
    {
        $query = Page::where('parent_id', $websiteId)->with(['threads']);
        
        // Filter by approval status
        if ($request->has('approved')) {
            $query->where('approved', $request->approved);
        }

        // Pagination
        $perPage = $request->get('per_page', 15);
        $pages = $query->latest()->paginate($perPage);

        return response()->json($pages);
    }

    /**
     * Approve a page.
     */
    public function approve(Request $request, string $id): JsonResponse
    {
        $page = Page::findOrFail($id);
        
        $validator = Validator::make($request->all(), [
            'approved_by' => 'required|exists:users,id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $page->update([
            'approved' => true,
            'approval_date' => now(),
            'approved_by' => $request->approved_by,
        ]);

        return response()->json([
            'message' => 'Page approved successfully',
            'page' => $page
        ]);
    }
}

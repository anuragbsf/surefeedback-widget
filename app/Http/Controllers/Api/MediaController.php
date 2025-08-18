<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class MediaController extends Controller
{
    /**
     * Upload a file
     */
    public function upload(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'file' => 'required|file|mimes:jpeg,png,jpg,gif,pdf,doc,docx|max:10240', // 10MB max
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $file = $request->file('file');
        $originalName = $file->getClientOriginalName();
        $extension = $file->getClientOriginalExtension();
        $filename = Str::uuid() . '.' . $extension;
        
        // Store file in storage/app/public/uploads
        $path = $file->storeAs('uploads', $filename, 'public');
        
        // Generate URL
        $url = Storage::url($path);
        
        $mediaItem = [
            'id' => Str::uuid(),
            'filename' => $filename,
            'original_name' => $originalName,
            'path' => $path,
            'url' => $url,
            'size' => $file->getSize(),
            'mime_type' => $file->getMimeType(),
            'uploaded_at' => now()->toISOString(),
        ];

        return response()->json($mediaItem, 201);
    }

    /**
     * Get file information
     */
    public function show(Request $request, string $id): JsonResponse
    {
        // In a real implementation, you would store media information in the database
        // For now, we'll return a basic response
        return response()->json([
            'id' => $id,
            'message' => 'Media item found'
        ]);
    }

    /**
     * Delete a file
     */
    public function destroy(Request $request, string $id): JsonResponse
    {
        // In a real implementation, you would:
        // 1. Find the media record in the database
        // 2. Delete the file from storage
        // 3. Delete the database record
        
        return response()->json([
            'message' => 'Media item deleted successfully'
        ]);
    }

    /**
     * Get media library (list all files)
     */
    public function index(Request $request): JsonResponse
    {
        $per_page = $request->get('per_page', 20);
        $page = $request->get('page', 1);

        // In a real implementation, you would fetch from database
        // For now, return empty response
        return response()->json([
            'data' => [],
            'meta' => [
                'current_page' => $page,
                'per_page' => $per_page,
                'total' => 0,
                'last_page' => 1,
            ]
        ]);
    }

    /**
     * Upload multiple files
     */
    public function uploadMultiple(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'files' => 'required|array|max:5',
            'files.*' => 'file|mimes:jpeg,png,jpg,gif,pdf,doc,docx|max:10240',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $uploadedFiles = [];

        foreach ($request->file('files') as $file) {
            $originalName = $file->getClientOriginalName();
            $extension = $file->getClientOriginalExtension();
            $filename = Str::uuid() . '.' . $extension;
            
            $path = $file->storeAs('uploads', $filename, 'public');
            $url = Storage::url($path);
            
            $uploadedFiles[] = [
                'id' => Str::uuid(),
                'filename' => $filename,
                'original_name' => $originalName,
                'path' => $path,
                'url' => $url,
                'size' => $file->getSize(),
                'mime_type' => $file->getMimeType(),
                'uploaded_at' => now()->toISOString(),
            ];
        }

        return response()->json([
            'files' => $uploadedFiles,
            'count' => count($uploadedFiles)
        ], 201);
    }

    /**
     * Serve a file
     */
    public function serve(Request $request, string $filename)
    {
        $path = storage_path('app/public/uploads/' . $filename);
        
        if (!file_exists($path)) {
            return response()->json([
                'code' => 'rest_media_not_found',
                'message' => 'File not found'
            ], 404);
        }

        return response()->file($path);
    }
}

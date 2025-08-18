<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\CommentController;
use App\Http\Controllers\Api\CommentThreadController;
use App\Http\Controllers\Api\SiteController;
use App\Http\Controllers\Api\PageController;
use App\Http\Controllers\Api\TokenController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\MediaController;

/*
|--------------------------------------------------------------------------
| Modern API Routes
|--------------------------------------------------------------------------
| These are clean, RESTful API routes for the Laravel backend.
| The WordPress-compatible routes are in web.php.
|--------------------------------------------------------------------------
*/

// Default Laravel user route
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Modern API routes (v1)
Route::prefix('v1')->group(function () {
    // Authentication
    Route::post('token', [TokenController::class, 'token']);
    Route::post('token/validate', [TokenController::class, 'validate']);
    
    // Users
    Route::get('users/me', [UserController::class, 'me']);
    Route::put('users/me', [UserController::class, 'updateMe']);
    Route::apiResource('users', UserController::class);
    
    // Media
    Route::post('media/upload', [MediaController::class, 'upload']);
    Route::post('media/upload-multiple', [MediaController::class, 'uploadMultiple']);
    Route::get('media/{filename}/serve', [MediaController::class, 'serve']);
    Route::apiResource('media', MediaController::class);
    
    // Site lookup by API key (for widget authentication)
    Route::post('sites/lookup', [SiteController::class, 'getByApiKey']);
    Route::post('sites/{site}/regenerate-key', [SiteController::class, 'regenerateApiKey']);
    
    // Core resources
    Route::apiResource('sites', SiteController::class);
    Route::apiResource('pages', PageController::class);
    Route::apiResource('comment-threads', CommentThreadController::class);
    Route::apiResource('comments', CommentController::class);
    
    // Relationship routes
    Route::get('sites/{site}/pages', [PageController::class, 'getBySite']);
    Route::get('sites/{site}/threads', [CommentThreadController::class, 'getBySite']);
    Route::get('sites/{site}/comments', [CommentController::class, 'getBySite']);
    Route::get('pages/{page}/threads', [CommentThreadController::class, 'getByPage']);
    Route::get('threads/{thread}/comments', [CommentController::class, 'getByThread']);
    Route::post('threads/{thread}/comments', [CommentController::class, 'createForThread']);
    
    // Action routes
    Route::post('comment-threads/{thread}/resolve', [CommentThreadController::class, 'resolve']);
    Route::post('comment-threads/{thread}/unresolve', [CommentThreadController::class, 'unresolve']);
    Route::post('comments/{comment}/approve', [CommentController::class, 'approve']);
    Route::post('comments/{comment}/unapprove', [CommentController::class, 'unapprove']);
});

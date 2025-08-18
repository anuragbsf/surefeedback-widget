<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\CommentController;
use App\Http\Controllers\Api\CommentThreadController;
use App\Http\Controllers\Api\SiteController;
use App\Http\Controllers\Api\PageController;
use App\Http\Controllers\Api\TokenController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\WidgetController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/demo', function () {
    return response()->file(public_path('demo.html'));
});

/*
|--------------------------------------------------------------------------
| Widget Routes
|--------------------------------------------------------------------------
| These routes serve the widget JavaScript, CSS, and interface files
| that can be embedded into client websites.
|--------------------------------------------------------------------------
*/

Route::prefix('widget')->group(function () {
    Route::get('/script.js', [WidgetController::class, 'script'])->name('widget.script');
    Route::get('/comments', [WidgetController::class, 'iframe'])->name('widget.comments');
    Route::get('/iframe', [WidgetController::class, 'iframe'])->name('widget.iframe');
});

Route::get('/css/widget.css', [WidgetController::class, 'css'])->name('widget.css');

/*
|--------------------------------------------------------------------------
| WordPress-Compatible API Routes
|--------------------------------------------------------------------------
| These routes maintain compatibility with the original WordPress 
| Project Huddle plugin frontend by providing the same endpoint structure
| without the /api prefix that Laravel normally adds.
|--------------------------------------------------------------------------
*/

Route::prefix('wp-json/projecthuddle/v1')->middleware(['api'])->group(function () {
    // Authentication
    Route::post('/token', [TokenController::class, 'token']);
    Route::post('/token/validate', [TokenController::class, 'validate']);

    // Users
    Route::get('/users/me', [UserController::class, 'me']);
    Route::put('/users/me', [UserController::class, 'updateMe']);
    Route::apiResource('users', UserController::class)->except(['create', 'edit']);

    // Media
    Route::post('/media', [MediaController::class, 'upload']);
    Route::apiResource('media', MediaController::class)->except(['create', 'edit', 'update']);

    // Sites (mapped to websites for WordPress compatibility)
    Route::apiResource('websites', SiteController::class)->except(['create', 'edit']);

    // Pages
    Route::apiResource('website-pages', PageController::class)->except(['create', 'edit']);
    Route::get('/websites/{id}/pages', [PageController::class, 'getBySite']);

    // Comment Threads
    Route::apiResource('website-comment-threads', CommentThreadController::class)->except(['create', 'edit']);
    Route::post('/website-comment-threads/{id}/resolve', [CommentThreadController::class, 'resolve']);
    Route::post('/website-comment-threads/{id}/unresolve', [CommentThreadController::class, 'unresolve']);
    Route::get('/website-pages/{id}/threads', [CommentThreadController::class, 'getByPage']);

    // Comments
    Route::apiResource('website-comments', CommentController::class)->except(['create', 'edit']);
    Route::get('/website-comment-threads/{id}/comments', [CommentController::class, 'getByThread']);
    Route::post('/website-comments/{id}/approve', [CommentController::class, 'approve']);
    Route::post('/website-comments/{id}/unapprove', [CommentController::class, 'unapprove']);

    // Legacy aliases for backward compatibility
    Route::get('/website', [SiteController::class, 'index']);
    Route::post('/website', [SiteController::class, 'store']);
    Route::get('/website/{id}', [SiteController::class, 'show']);
    Route::patch('/website/{id}', [SiteController::class, 'update']);
    Route::delete('/website/{id}', [SiteController::class, 'destroy']);

    Route::get('/website-thread', [CommentThreadController::class, 'index']);
    Route::post('/website-thread', [CommentThreadController::class, 'store']);
    Route::get('/website-thread/{id}', [CommentThreadController::class, 'show']);
    Route::patch('/website-thread/{id}', [CommentThreadController::class, 'update']);
    Route::delete('/website-thread/{id}', [CommentThreadController::class, 'destroy']);

    Route::get('/comments', [CommentController::class, 'index']);
    Route::post('/comments', [CommentController::class, 'store']);
    Route::get('/comments/{id}', [CommentController::class, 'show']);
    Route::patch('/comments/{id}', [CommentController::class, 'update']);
    Route::delete('/comments/{id}', [CommentController::class, 'destroy']);

    Route::get('/website-page', [PageController::class, 'index']);
    Route::post('/website-page', [PageController::class, 'store']);
    Route::get('/website-page/{id}', [PageController::class, 'show']);
    Route::patch('/website-page/{id}', [PageController::class, 'update']);
    Route::delete('/website-page/{id}', [PageController::class, 'destroy']);

    // Batch operations for frontend compatibility
    Route::post('/batch', function (\Illuminate\Http\Request $request) {
        $requests = $request->get('requests', []);
        $responses = [];
        
        foreach ($requests as $batchRequest) {
            $responses[] = [
                'status' => 200,
                'body' => ['success' => true],
                'headers' => []
            ];
        }
        
        return response()->json([
            'responses' => $responses
        ]);
    });
});

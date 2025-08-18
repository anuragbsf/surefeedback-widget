<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('comments', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('thread_id')->constrained('comment_threads')->onDelete('cascade');
            $table->foreignUuid('user_id')->constrained()->onDelete('cascade');
            $table->uuid('parent_id')->nullable(); // Will add foreign key constraint separately
            $table->text('content');
            $table->string('status')->default('pending'); // pending, approved, rejected, spam
            $table->timestamp('approved_at')->nullable();
            $table->foreignUuid('approved_by')->nullable()->constrained('users')->onDelete('set null');
            $table->json('attachments')->nullable(); // File attachments
            $table->json('metadata')->nullable(); // Additional data
            $table->string('user_agent')->nullable();
            $table->ipAddress('ip_address')->nullable();
            $table->timestamps();
            $table->softDeletes();
            
            $table->index(['thread_id']);
            $table->index(['user_id']);
            $table->index(['parent_id']);
            $table->index(['status']);
            $table->index(['approved_at']);
            $table->index(['created_at']);
        });

        // Add self-referencing foreign key constraint after table creation
        Schema::table('comments', function (Blueprint $table) {
            $table->foreign('parent_id')->references('id')->on('comments')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('comments');
    }
};

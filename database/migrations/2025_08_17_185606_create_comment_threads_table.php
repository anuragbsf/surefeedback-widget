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
        Schema::create('comment_threads', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('page_id')->constrained()->onDelete('cascade');
            $table->foreignUuid('created_by')->constrained('users')->onDelete('cascade');
            $table->string('title')->nullable();
            $table->text('content')->nullable();
            $table->string('status')->default('open'); // open, resolved, closed
            $table->timestamp('resolved_at')->nullable();
            $table->foreignUuid('resolved_by')->nullable()->constrained('users')->onDelete('set null');
            $table->decimal('position_x', 8, 2)->nullable(); // X coordinate 
            $table->decimal('position_y', 8, 2)->nullable(); // Y coordinate 
            $table->string('element_selector')->nullable(); // CSS selector for target element
            $table->string('priority')->default('normal'); // low, normal, high, urgent
            $table->json('metadata')->nullable(); // Additional data
            $table->timestamps();
            $table->softDeletes();
            
            $table->index(['page_id']);
            $table->index(['created_by']);
            $table->index(['status']);
            $table->index(['priority']);
            $table->index(['resolved_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('comment_threads');
    }
};

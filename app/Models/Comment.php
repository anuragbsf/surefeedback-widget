<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Comment extends Model
{
    use HasFactory, SoftDeletes;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'thread_id',
        'user_id',
        'site_id',
        'organization_id',
        'content',
        'type',
        'sentiment',
        'ai_priority_score',
        'device_setting_id',
        'browser',
        'browser_info',
        'category',
        'context_info',
        'device_info',
        'device_type',
        'element_anchor',
        'event_id',
        'ip_address',
        'is_mobile',
        'metadata',
        'os',
        'page_title',
        'page_url',
        'parent_comment_id',
        'priority',
        'referrer',
        'route',
        'screenshot_id',
        'sdk_version',
        'section',
        'session_id',
        'status',
        'tags',
        'touch_enabled',
        'tracking_info',
        'user_agent',
        'version',
        'viewport_info',
        'path',
        'xpath',
        'relative_x',
        'relative_y',
        'page_x',
        'page_y',
        'html',
        'screen_position',
        'res_x',
        'res_y',
    ];

    protected $casts = [
        'browser_info' => 'array',
        'context_info' => 'array',
        'device_info' => 'array',
        'element_anchor' => 'array',
        'metadata' => 'array',
        'tags' => 'array',
        'tracking_info' => 'array',
        'viewport_info' => 'array',
        'screen_position' => 'array',
        'is_mobile' => 'boolean',
        'touch_enabled' => 'boolean',
        'ai_priority_score' => 'float',
        'relative_x' => 'decimal:2',
        'relative_y' => 'decimal:2',
        'page_x' => 'decimal:2',
        'page_y' => 'decimal:2',
        'res_x' => 'integer',
        'res_y' => 'integer',
    ];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (empty($model->id)) {
                $model->id = Str::uuid();
            }
        });
    }

    public function thread()
    {
        return $this->belongsTo(CommentThread::class, 'thread_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function site()
    {
        return $this->belongsTo(Site::class, 'site_id');
    }

    public function parentComment()
    {
        return $this->belongsTo(Comment::class, 'parent_comment_id');
    }

    public function replies()
    {
        return $this->hasMany(Comment::class, 'parent_comment_id');
    }

    public function screenshot()
    {
        return $this->belongsTo(Screenshot::class, 'screenshot_id');
    }

    public function attachments()
    {
        return $this->belongsToMany(Attachment::class, 'comment_attachments');
    }

    // Get API URL for frontend compatibility
    public function getApiUrlAttribute()
    {
        return url("/api/wp-json/projecthuddle/v1/comments/{$this->id}");
    }
}

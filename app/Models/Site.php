<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Site extends Model
{
    use HasFactory, SoftDeletes;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'user_id',
        'title',
        'description',
        'url',
        'domain',
        'api_key',
        'settings',
        'members',
        'items_status',
        'resolve_status',
        'status',
        'last_activity_at',
    ];

    protected $casts = [
        'settings' => 'array',
        'members' => 'array',
        'items_status' => 'array',
        'resolve_status' => 'array',
        'last_activity_at' => 'datetime',
    ];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (empty($model->id)) {
                $model->id = Str::uuid();
            }
            if (empty($model->api_key)) {
                $model->api_key = Str::random(32);
            }
        });
    }

    public function threads()
    {
        return $this->hasMany(CommentThread::class, 'site_id');
    }

    public function comments()
    {
        return $this->hasMany(Comment::class, 'site_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    // Get API URL for frontend compatibility
    public function getApiUrlAttribute()
    {
        return url("/api/wp-json/projecthuddle/v1/website/{$this->id}");
    }
}

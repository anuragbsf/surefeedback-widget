<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Page extends Model
{
    use HasFactory, SoftDeletes;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'parent_id', // website/site ID
        'title',
        'url',
        'resolve_status',
        'approved',
        'approval_date',
        'approved_by',
        'metadata',
    ];

    protected $casts = [
        'resolve_status' => 'array',
        'approved' => 'boolean',
        'approval_date' => 'datetime',
        'metadata' => 'array',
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

    public function website()
    {
        return $this->belongsTo(Site::class, 'parent_id');
    }

    public function threads()
    {
        return $this->hasMany(CommentThread::class, 'parent_id');
    }

    public function approvedBy()
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    // Get API URL for frontend compatibility
    public function getApiUrlAttribute()
    {
        return url("/api/wp-json/projecthuddle/v1/website-page/{$this->id}");
    }

    public function scopeApproved($query)
    {
        return $query->where('approved', true);
    }

    public function scopeUnapproved($query)
    {
        return $query->where('approved', false);
    }
}

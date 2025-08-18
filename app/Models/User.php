<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Str;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, SoftDeletes;

    /**
     * Indicates if the model's ID is auto-incrementing.
     *
     * @var bool
     */
    public $incrementing = false;

    /**
     * The data type of the auto-incrementing ID.
     *
     * @var string
     */
    protected $keyType = 'string';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();
        
        static::creating(function ($model) {
            if (empty($model->id)) {
                $model->id = Str::uuid();
            }
        });
    }

    /**
     * Get the API URL for the user
     */
    public function getApiUrlAttribute(): string
    {
        return url("/api/v1/users/{$this->id}");
    }

    /**
     * Get all sites owned by this user
     */
    public function sites()
    {
        return $this->hasMany(Site::class);
    }

    /**
     * Get all comments by this user
     */
    public function comments()
    {
        return $this->hasMany(Comment::class);
    }

    /**
     * Get all comment threads created by this user
     */
    public function commentThreads()
    {
        return $this->hasMany(CommentThread::class, 'created_by');
    }

    /**
     * Get comment threads resolved by this user
     */
    public function resolvedThreads()
    {
        return $this->hasMany(CommentThread::class, 'resolved_by');
    }

    /**
     * Get comments approved by this user
     */
    public function approvedComments()
    {
        return $this->hasMany(Comment::class, 'approved_by');
    }
}

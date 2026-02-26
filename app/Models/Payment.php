<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    use HasFactory;

     protected $fillable =
     [
        'type',
        'date_de_payment',
        'statut',
    ];
    public function billets()
   {
     return $this->hasMany(Billet::class, 'payment_id');
   }
}

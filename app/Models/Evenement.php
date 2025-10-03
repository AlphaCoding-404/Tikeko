<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;


class Evenement extends Model
{
    use HasFactory;
     protected $fillable =
    [
        'titre',
        'dateEvenement',
        'heure',
        'lieu',
        'categorie',
        'description',
        'longDescription',
        'photoEvenement',
        'videoEvenement',
        'evaluation',
        'etat',
        'nombre_de_place',
        'administrateur_id',
        'tarif_id'
    ];
    public function staff()
    {
        return $this->belongsToMany(Utilisateur::class, 'evenement_utilisateur', 'evenement_id', 'utilisateur_id')
                    ->withPivot('role')
                    ->withTimestamps();
    }
    public function administrateur()
    {
        return $this->belongsTo(Utilisateur::class,'administrateur_id');
    }
     public function tarif()
    {
        return $this->belongsTo(Tarif::class);
    }
    public function billets()
    {
        return $this->hasMany(Billet::class, 'evenement_id');
    }
     public function payments()
    {
        return $this->hasMany(Payment::class, 'evenement_id');
    }
    public function organisateurs()
    {
        return $this->belongsToMany(
            Utilisateur::class,
            'evenement_utilisateur', // la table pivot
            'evenement_id',
            'utilisateur_id'
        )->withPivot('role')
        ->withTimestamps();
   }
}


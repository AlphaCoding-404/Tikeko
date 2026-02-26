<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\InscriptionController;
use App\Http\Controllers\EvenementController;
use App\Http\Controllers\BilletController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\AdminEvenementController;
use App\Http\Controllers\UtilisateurController;
use App\Http\Controllers\TarifController;
use App\Http\Controllers\UtilisateurSuperAdminController;
use App\Http\Controllers\EvenementSuperAdminController;



/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/


Route::post('/register', [InscriptionController::class, 'store']);
Route::post('/login', [InscriptionController::class, 'login']);

Route::get('/evenements', [EvenementController::class, 'index']);
Route::get('/evenements/{id}', [EvenementController::class, 'show']);
Route::get('/organisateur/{userId}/evenements', [EvenementController::class, 'mesEvenements']);
Route::get('/evenement/{id}/billets', [BilletController::class, 'getBilletsByEvent']);

Route::prefix('billets')->group(function () {
    // Récupérer un billet par qr_code
    Route::get('/qr/{qr_code}', [BilletController::class, 'getByQrCode']);

    // Valider un billet par qr_code
    Route::post('/qr/{qr_code}/validate', [BilletController::class, 'validateTicket']);
});

Route::middleware('auth:api')->get('/tickets', [BilletController::class, 'index']);
Route::middleware('auth:api')->get('/tickets/{id}', [BilletController::class, 'show']);
Route::middleware('auth:api')->post('/payments', [PaymentController::class, 'store']);

// Pour le reste des actions CRUD Admin Evenement(store, show, update, destroy)
Route::get('/AdminEvenements', [AdminEvenementController::class, 'index']);
Route::apiResource('AdminEvenements', AdminEvenementController::class)->except(['index']);

// Pour le reste des actions CRUD Admin Organisateur(store, show, update, destroy)
Route::get('/organisateurs-tous', [UtilisateurController::class, 'tousLesOrganisateurs']);
Route::get('/utilisateurs-nombre', [UtilisateurController::class, 'nombreTotal']);
Route::get('/organisateurs', [UtilisateurController::class, 'LesOrganisateurs']);
Route::apiResource('users', UtilisateurController::class)->except(['index']);


Route::get('/administrateurs', [UtilisateurController::class, 'LesAdministrateurs']);
Route::apiResource('tarifs', TarifController::class);
Route::get('/tarifs', [TarifController::class, 'index']);

Route::get('/payments', [PaymentController::class, 'index']);
Route::delete('/payments/{id}', [PaymentController::class, 'destroy']);

// Récupérer tous les billets utilisés pour un admin donné
Route::get('/billets/utilises/{adminId}', [BilletController::class, 'billetsUtilisesParAdmin']);
Route::get('/evenements/admin/{id}', [EvenementController::class, 'evenementsParAdmin']);

// Routes pour Super Admin - Gestion des utilisateurs et événements
Route::apiResource('superUsers', UtilisateurSuperAdminController::class);
Route::apiResource('superEvents', EvenementSuperAdminController::class);


//CETTE ROUTE ALIMENTE LE HOOK useAdminBillet.js POUR AVOIR LES BILLETS PAR EVENEMENT POUR UN ADMINISTRATEUR
Route::get('/admin/billets', [BilletController::class, 'billetsParEvenement']);

//CETTE ROUTE ALIMENTE LE HOOK useAdminBillet.js POUR SUPPRIMER UN BILLET
Route::delete('/billets/{id}', [BilletController::class, 'destroy']);

//CETTE ROUTE ALIEMENTE LE HOOK useUserEvenement.js POUR AVOIR LES EVENEMENTS D'UN ADMINISTRATEUR
Route::get('/evenements/participant/{id}', [EvenementController::class, 'getByParticipant']);


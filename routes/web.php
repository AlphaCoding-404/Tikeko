<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ForgotPasswordController;
use App\Http\Controllers\ResetPasswordController;


/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/
// Envoi du lien de réinitialisation
Route::post('/password/email', [ForgotPasswordController::class, 'sendResetLinkEmail']);
// Réinitialisation du mot de passe
Route::post('/password/reset', [ResetPasswordController::class, 'reset']);

Route::get('/{any}', function () {
    return view('Home');
})->where('any', '.*');





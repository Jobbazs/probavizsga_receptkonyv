<?php

use App\Http\Controllers\KategoriaController;
use App\Http\Controllers\ReceptekController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/recepteks', [ReceptekController::class, 'index']);
Route::get('/recepteks/{id}', [ReceptekController::class, 'show']);
Route::post('/recepteks', [ReceptekController::class, 'store']);
Route::put('/recepteks/{id}', [ReceptekController::class, 'update']);
Route::delete('/recepteks/{id}', [ReceptekController::class, 'destroy']);
Route::get('/recepteks/kategoriak/{kat_id}', [ReceptekController::class, 'filterByKategoria']);
Route::get('/kategorias', [KategoriaController::class, 'index']);

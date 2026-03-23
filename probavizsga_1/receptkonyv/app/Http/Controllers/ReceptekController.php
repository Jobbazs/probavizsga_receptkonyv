<?php

namespace App\Http\Controllers;

use App\Models\Receptek;
use App\Http\Requests\StoreReceptekRequest;
use App\Http\Requests\UpdateReceptekRequest;

class ReceptekController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Receptek::with('kategoria')->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreReceptekRequest $request)
  
{
	$user = new Receptek();
	$user->fill($request->all());
	$user->save();
	return response()->json($user, 201);
}

    /**
     * Display the specified resource.
     */
     public function show(string $id)
{
	return Receptek::find($id);
}

    /**
     * Update the specified resource in storage.
     */
public function update(UpdateReceptekRequest $request, string $id)
{
    $user = Receptek::find($id);
    $user->fill($request->all());
    $user->save();
    return response()->json($user, 200);
}

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
{
	$user = Receptek::find($id)->delete();
	return response()->json(null, 200);
}
}

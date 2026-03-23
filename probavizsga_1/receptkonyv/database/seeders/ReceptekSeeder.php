<?php

namespace Database\Seeders;

use App\Models\Receptek;
use Illuminate\Database\Seeder;

class ReceptekSeeder extends Seeder
{
    public function run(): void
    {
        // Főételek (kat_id: 1)
        Receptek::create([
            'nev' => 'Gulyás',
            'kat_id' => 1,
            'kep_eleresi_ut' => '',
            'leiras' => 'Klasszikus magyar gulyás. Kockára vágott marhahúst hagymával és paprikával megpárolunk, majd vízzel felöntve puhára főzzük.',
        ]);
        Receptek::create([
            'nev' => 'Rakott krumpli',
            'kat_id' => 1,
            'kep_eleresi_ut' => '',
            'leiras' => 'Főtt krumplit felszeletelünk, rétegezzük főtt tojással és kolbásszal, tejföllel leöntjük és megsütjük.',
        ]);
        Receptek::create([
            'nev' => 'Töltött paprika',
            'kat_id' => 1,
            'kep_eleresi_ut' => '',
            'leiras' => 'Darált húst rizzsel és fűszerekkel megtöltjük a paprikákba, paradicsomszószban főzzük készre.',
        ]);

        // Levesek (kat_id: 2)
        Receptek::create([
            'nev' => 'Paradicsomleves',
            'kat_id' => 2,
            'kep_eleresi_ut' => '',
            'leiras' => 'Friss paradicsomból készült krémes leves, csipetke tésztával tálalva.',
        ]);
        Receptek::create([
            'nev' => 'Francia hagymaleves',
            'kat_id' => 2,
            'kep_eleresi_ut' => '',
            'leiras' => 'Karamellizált hagymából készült leves, pirított kenyérrel és reszelt sajttal a tetején.',
        ]);

        // Édességek (kat_id: 3)
        Receptek::create([
            'nev' => 'Somlói galuska',
            'kat_id' => 3,
            'kep_eleresi_ut' => '',
            'leiras' => 'Piskótából, dióból, mazsolából és csokoládéöntetből álló klasszikus magyar desszert tejszínhabbal.',
        ]);
        Receptek::create([
            'nev' => 'Túrógombóc',
            'kat_id' => 3,
            'kep_eleresi_ut' => '',
            'leiras' => 'Túróból és grízbő készült gombócok, tejföllel és porcukorral tálalva.',
        ]);

        // Saláták (kat_id: 4)
        Receptek::create([
            'nev' => 'Görög saláta',
            'kat_id' => 4,
            'kep_eleresi_ut' => '',
            'leiras' => 'Paradicsom, uborka, olívabogyó és fetasajt olivaolajjal és oregánóval ízesítve.',
        ]);
    }
}
<?php

use Illuminate\Support\Facades\Route;

Route::get('/', fn () => view('index'))->name('home');
Route::get('/index.html', fn () => view('index'));

Route::get('/about', fn () => view('about'))->name('about');
Route::get('/about.html', fn () => view('about'));

Route::get('/vision', fn () => view('vision'))->name('vision');
Route::get('/vision.html', fn () => view('vision'));

Route::get('/mission', fn () => view('mission'))->name('mission');
Route::get('/mission.html', fn () => view('mission'));

Route::get('/contact', fn () => view('contact'))->name('contact');
Route::get('/contact.html', fn () => view('contact'));

Route::get('/pillars/{slug}', function (string $slug) {
    $name = str_ends_with($slug, '.html') ? substr($slug, 0, -5) : $slug;

    $allowed = [
        'academy',
        'creative-studio',
        'workforce-talent',
        'business-solutions',
        'enterprise-government',
        'entrepreneurship-opc',
        'research-innovation',
        'future-technology',
    ];

    abort_unless(in_array($name, $allowed, true), 404);

    return view("pillars.$name");
})->where('slug', '[a-z-]+(\.html)?')->name('pillars.show');

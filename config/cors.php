<?php

return [

    'paths' => ['api/*'],

    'allowed_methods' => ['*'],

    // Alamat frontend diatur lewat FRONTEND_URLS di file .env
    'allowed_origins' => array_filter(array_map(
        'trim',
        explode(',', env('FRONTEND_URLS', 'http://127.0.0.1:5500,http://localhost:5500'))
    )),

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    // Token dikirim lewat header Authorization, bukan cookie
    'supports_credentials' => false,

];

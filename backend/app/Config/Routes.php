$routes->group('api', function($routes) {
    // Public routes (no auth required)
    $routes->post('register', 'AuthController::register');
    $routes->post('login', 'AuthController::login');

    // Teacher register - you can choose if it should be public or protected
    $routes->post('register-teacher', 'AuthController::registerTeacher');

    // Protected routes (require JWT auth filter)
    $routes->group('', ['filter' => 'jwt'], function($routes) {
        $routes->get('me', 'AuthController::me');
        $routes->get('teachers', 'TeacherController::index');
        $routes->get('users', 'TeacherController::users');
        $routes->put('teachers/(:num)', 'TeacherController::update/$1');
    });
});

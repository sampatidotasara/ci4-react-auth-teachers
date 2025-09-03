$routes->group('api', function($routes) {
    // public
    $routes->post('register', 'AuthController::register');
    $routes->post('login', 'AuthController::login');
    $routes->post('register-teacher', 'AuthController::registerTeacher');
    // protected with JWT
    $routes->group('', ['filter' => 'jwt'], function($routes) {
        $routes->get('me', 'AuthController::me');
        $routes->get('teachers', 'TeacherController::index');
        $routes->get('users', 'TeacherController::users');
        $routes->put('teachers/(:num)', 'TeacherController::update/$1');
    });
 });

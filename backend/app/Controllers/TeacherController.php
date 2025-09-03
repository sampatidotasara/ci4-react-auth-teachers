 <?php
 namespace App\Controllers;
 use App\Models\TeacherModel;
 use App\Models\AuthUserModel;
 use CodeIgniter\RESTful\ResourceController;
 class TeacherController extends ResourceController
 {
 protected $format = 'json';
 // GET /api/teachers (protected)
 public function index()
 {
 $teachers = (new TeacherModel())->select('teachers.*, auth_user.email, auth_user.first_name, 
auth_user.last_name')->join('auth_user', 'auth_user.id = teachers.user_id')->findAll();
 return $this->respond($teachers);
 }
 // GET /api/users (protected)
 public function users()
 {
 $users = (new AuthUserModel())->findAll();
 return $this->respond($users);
 }
 // PUT /api/teachers/{id} (protected)
 public function update($id = null)
 {
 $data = $this->request->getJSON(true) ?? $this->request->getRawInput();
 $model = new TeacherModel();
 if (!$model->find($id)) return $this->failNotFound('Teacher not found');
 $model->update($id, $data);
 return $this->respondUpdated(['id' => $id]);
 }
 }

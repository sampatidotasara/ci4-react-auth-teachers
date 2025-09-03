<?php
 namespace App\Controllers;
 use App\Models\AuthUserModel;
 use App\Models\TeacherModel;
 use App\Services\JWTService;
 use CodeIgniter\RESTful\ResourceController;
 class AuthController extends ResourceController
 {
 protected $format = 'json';
 // POST /api/register
 public function register()
 {
 $rules = [
 'email' => 'required|valid_email|is_unique[auth_user.email]',
 'first_name' => 'required|min_length[2]',
 'last_name' => 'required|min_length[2]',
 'password' => 'required|min_length[6]'
 ];
 if (!$this->validate($rules)) {
 return $this->failValidationErrors($this->validator->getErrors());
 }
 $data = $this->request->getJSON(true) ?? $this->request->getPost();
 $userModel = new AuthUserModel();
 $id = $userModel->insert([
 'email' => $data['email'],
 'first_name' => $data['first_name'],
 'last_name' => $data['last_name'],
 'password' => password_hash($data['password'], PASSWORD_BCRYPT),
 ]);
 return $this->respondCreated(['id' => $id]);
 }
 // POST /api/login
 public function login()
 {
 $data = $this->request->getJSON(true) ?? $this->request->getPost();
 $user = (new AuthUserModel())->where('email', $data['email'] ?? '')
>first();
 if (!$user || !password_verify($data['password'] ?? '',
 $user['password'])) {
 return $this->fail(['message' => 'Invalid credentials'], 401);
 }
 $token = JWTService::generateToken([
 'uid' => $user['id'],
 'email' => $user['email'],
 ]);
 return $this->respond(['token' => $token, 'user' => [
 'id' => $user['id'],
 'email' => $user['email'],
 'first_name' => $user['first_name'],
 'last_name' => $user['last_name']
 ]]);
 }
 // POST /api/register-teacher (single endpoint to create both auth_user + 
teachers)
public function registerTeacher()
 {
 $data = $this->request->getJSON(true) ?? $this->request->getPost();
 $rules = [
 'email' => 'required|valid_email|is_unique[auth_user.email]',
 'first_name' => 'required|min_length[2]',
 'last_name' => 'required|min_length[2]',
 'password' => 'required|min_length[6]',
 'university_name' => 'required',
 'gender' => 'required|in_list[male,female,other]',
 'year_joined' => 'required|integer'
 ];
 if (!$this->validate($rules)) {
 return $this->failValidationErrors($this->validator->getErrors());
 }
 $db = db_connect();
 $db->transBegin();
 try {
 $userModel = new AuthUserModel();
 $userId = $userModel->insert([
 'email' => $data['email'],
 'first_name' => $data['first_name'],
 'last_name' => $data['last_name'],
 'password' => password_hash($data['password'], PASSWORD_BCRYPT),
 ]);
 $teacherModel = new TeacherModel();
 $teacherId = $teacherModel->insert([
 'user_id' => $userId,
 'university_name' => $data['university_name'],
 'gender' => $data['gender'],
 'year_joined' => (int)$data['year_joined'],
 'department' => $data['department'] ?? null,
 ]);
 $db->transCommit();
 return $this->respondCreated(['user_id' => $userId, 'teacher_id' =>
 $teacherId]);
 } catch (\Throwable $e) {
 $db->transRollback();
 return $this->failServerError($e->getMessage());
 }
 }
 // GET /api/me (protected)
 public function me()
{
 $tokenUser = $this->request->user ?? null;
 return $this->respond(['user' => $tokenUser]);
 }
 }

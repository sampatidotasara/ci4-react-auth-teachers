 <?php
 namespace App\Database\Seeds;
 use CodeIgniter\Database\Seeder;
 use App\Models\AuthUserModel;
 use App\Models\TeacherModel;
 class DatabaseSeeder extends Seeder
 {
 public function run()
 {
 $userId = (new AuthUserModel())->insert([
 'email' => 'alice@example.com',
 'first_name' => 'Alice',
 'last_name' => 'Ng',
 'password' => password_hash('password123', PASSWORD_BCRYPT),
 ]);
 (new TeacherModel())->insert([
 'user_id' => $userId,
 'university_name' => 'IIT Bombay',
 'gender' => 'female',
 'year_joined' => 2019,
 'department' => 'CSE',
 ]);
 }
 }

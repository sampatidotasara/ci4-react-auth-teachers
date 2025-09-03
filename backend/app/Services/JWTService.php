 <?php
 namespace App\Services;
 use Firebase\JWT\JWT;
 use Firebase\JWT\Key;
 class JWTService
 {
 public static function generateToken(array $payload): string
 {
 $now = time();
 $ttl = (int) env('JWT_TTL', 3600);
 $payload = array_merge([
 'iat' => $now,
 'exp' => $now + $ttl,
 ], $payload);
 return JWT::encode($payload, env('JWT_SECRET'), 'HS256');
 }
 public static function verify(string $token)
 {
 return JWT::decode($token, new Key(env('JWT_SECRET'), 'HS256'));
 }
 }

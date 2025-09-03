 <?php
 namespace App\Filters;
 use CodeIgniter\HTTP\RequestInterface;
 use CodeIgniter\HTTP\ResponseInterface;
 use CodeIgniter\Filters\FilterInterface;
 use App\Services\JWTService;
 class JWTAuthFilter implements FilterInterface
 {
 public function before(RequestInterface $request, $arguments = null)
 {
 $header = $request->getHeaderLine('Authorization');
 if (!$header || !str_starts_with($header, 'Bearer ')) {
 return service('response')->setJSON(['message' => 'Missing bearer 
token'])->setStatusCode(401);
 }
 $token = substr($header, 7);
 try {
 $decoded = JWTService::verify($token);
 // make user info available
 $request->user = (array)$decoded;
 } catch (\Throwable $e) {
 return service('response')->setJSON(['message' => 'Invalid/expired 
token'])->setStatusCode(401);
 }
 }
 public function after(RequestInterface $request, ResponseInterface
 $response, $arguments = null)
 {
 // no-op
 }
 }

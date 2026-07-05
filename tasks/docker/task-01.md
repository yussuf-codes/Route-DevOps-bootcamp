# Q1: Running Your First Container:
## 1: Pulling the official `nginx` image from Docker Hub:
### Command:
```bash
docker image pull nginx
```
### Output:
```bash
Using default tag: latest
latest: Pulling from library/nginx
...output omitted...
Digest: sha256:ec4ed8b5299e5e90694af7750eb6dffd2627317d30544d056b0371f8082f7bce
Status: Downloaded newer image for nginx:latest
docker.io/library/nginx:latest
```
### Command:
```bash
docker image ls
```
### Output:
```bash
IMAGE          ID             DISK USAGE   CONTENT SIZE
nginx:latest   ec4ed8b5299e        241MB           66MB
```
## 2: Creating the container:
### Command:
```bash
docker container create -p 8080:80 --hostname web_server --name nginx_server nginx
```
### Output:
```bash
d76f6404223bce9139849265a933db01d70e7ad680eb836f512faaedb9e1ba23
```
### Command:
```bash
docker container ls -a
```
### Output:
```bash
CONTAINER ID   IMAGE     COMMAND                  CREATED              STATUS    PORTS     NAMES
d76f6404223b   nginx     "/docker-entrypoint."   About a minute ago   Created             nginx_server
```
## 3: Starting the container:
### Command:
```bash
docker container start nginx_server
docker container ls
```
### Output:
```
CONTAINER ID   IMAGE     COMMAND                  CREATED         STATUS          PORTS                                     NAMES
d76f6404223b   nginx     "/docker-entrypoint."    3 minutes ago   Up 26 seconds   0.0.0.0:8080->80/tcp, [::]:8080->80/tcp   nginx_server
```
### Command:
```bash
curl 0.0.0.0:8080
```
### Output:
```html
<!DOCTYPE html>
<html>
<head>
<title>Welcome to nginx!</title>
<style>
html { color-scheme: light dark; }
body { width: 35em; margin: 0 auto;
font-family: Tahoma, Verdana, Arial, sans-serif; }
</style>
</head>
<body>
<h1>Welcome to nginx!</h1>
<p>If you see this page, nginx is successfully installed and working.
Further configuration is required for the web server, reverse proxy, 
API gateway, load balancer, content cache, or other features.</p>
<p>For online documentation and support please refer to
<a href="https://nginx.org/">nginx.org</a>.<br/>
To engage with the community please visit
<a href="https://community.nginx.org/">community.nginx.org</a>.<br/>
For enterprise grade support, professional services, additional 
security features and capabilities please refer to
<a href="https://f5.com/nginx">f5.com/nginx</a>.</p>
<p><em>Thank you for using nginx.</em></p>
</body>
</html>
```
# Q2: Interactive Container Exploration:
## 1: Pulling the official `ubuntu` image from Docker Hub:
```bash
docker image pull ubuntu
```
```bash
Using default tag: latest
latest: Pulling from library/ubuntu
...output omitted...
Digest: sha256:b7f48194d4d8b763a478a621cdc81c27be222ba2206ca3ca6bc42b49685f3d9e
Status: Downloaded newer image for ubuntu:latest
docker.io/library/ubuntu:latest
```
### Command:
```bash
docker image ls
```
### Output:
```bash
IMAGE           ID             DISK USAGE   CONTENT SIZE
nginx:latest    ec4ed8b5299e        241MB           66MB
ubuntu:latest   b7f48194d4d8        160MB         45.3MB
```
## 2: Creating the container:
### Command:
```bash
docker container create -it --hostname ubuntu_container --name ubuntu_container ubuntu
```
### Output:
```
4a5009cfa2923c6a4691f32c67da9e6344601a5ca3312b568710becc7953bf7f
```
### Command:
```bash
docker container ls -a
```
### Output:
```bash
CONTAINER ID   IMAGE     COMMAND       CREATED          STATUS    PORTS     NAMES
93cb0d956415   ubuntu    "/bin/bash"   50 seconds ago   Created             ubuntu_container
```
## 3: Starting the container:
### Command:
```bash
docker start -ai ubuntu_container
```
### Command:
```bash
uname -a
```
### Output:
```bash
Linux ubuntu_container 7.0.0-27-generic #27-Ubuntu SMP PREEMPT_DYNAMIC Thu Jun 18 19:13:49 UTC 2026 x86_64 GNU/Linux
```
# Q3: Container Lifecycle Management:
## 1: Creating the container:
### Command:
```bash
docker container create --name my-database -e MYSQL_ROOT_PASSWORD=secure123 mysql
```
### Command:
```bash
docker container start my-database
```
### Command:
```bash
docker container ls
```
### Output:
```bash
CONTAINER ID   IMAGE     COMMAND                  CREATED              STATUS          PORTS                 NAMES
d67adaa0dcb8   mysql     "docker-entrypoint.s"    About a minute ago   Up 42 seconds   3306/tcp, 33060/tcp   my-database
```
## 2: Stopping the container gracefully:
### Command:
```bash
docker container stop my-database
```
# Q4: Monitoring Container Logs:
## 1: Running the container:
### Command:
```bash
docker run -d -p 8080:80 --hostname web_server --name nginx_server nginx
```
## 2: Viewing the last 20 lines of the container's logs:
### Command:
```bash
docker container logs nginx_server | tail -n 20
```
### Output:
```bash
2026/07/04 22:11:25 [notice] 1#1: using the "epoll" event method
2026/07/04 22:11:25 [notice] 1#1: nginx/1.31.2
2026/07/04 22:11:25 [notice] 1#1: built by gcc 14.2.0 (Debian 14.2.0-19) 
2026/07/04 22:11:25 [notice] 1#1: OS: Linux 7.0.0-27-generic
2026/07/04 22:11:25 [notice] 1#1: getrlimit(RLIMIT_NOFILE): 1024:524288
2026/07/04 22:11:25 [notice] 1#1: start worker processes
2026/07/04 22:11:25 [notice] 1#1: start worker process 29
2026/07/04 22:11:25 [notice] 1#1: start worker process 30
2026/07/04 22:11:25 [notice] 1#1: start worker process 31
2026/07/04 22:11:25 [notice] 1#1: start worker process 32
2026/07/04 22:13:38 [error] 29#29: *5 open() "/usr/share/nginx/html/favicon.ico" failed (2: No such file or directory), client: 172.17.0.1, server: localhost, request: "GET /favicon.ico HTTP/1.1", host: "0.0.0.0:8080", referrer: "http://0.0.0.0:8080/"
/docker-entrypoint.sh: /docker-entrypoint.d/ is not empty, will attempt to perform configuration
/docker-entrypoint.sh: Looking for shell scripts in /docker-entrypoint.d/
/docker-entrypoint.sh: Launching /docker-entrypoint.d/10-listen-on-ipv6-by-default.sh
10-listen-on-ipv6-by-default.sh: info: Getting the checksum of /etc/nginx/conf.d/default.conf
10-listen-on-ipv6-by-default.sh: info: Enabled listen on IPv6 in /etc/nginx/conf.d/default.conf
/docker-entrypoint.sh: Sourcing /docker-entrypoint.d/15-local-resolvers.envsh
/docker-entrypoint.sh: Launching /docker-entrypoint.d/20-envsubst-on-templates.sh
/docker-entrypoint.sh: Launching /docker-entrypoint.d/30-tune-worker-processes.sh
/docker-entrypoint.sh: Configuration complete; ready for start up
172.17.0.1 - - [04/Jul/2026:22:13:17 +0000] "GET / HTTP/1.1" 200 896 "-" "curl/8.18.0" "-"
172.17.0.1 - - [04/Jul/2026:22:13:17 +0000] "GET / HTTP/1.1" 200 896 "-" "curl/8.18.0" "-"
172.17.0.1 - - [04/Jul/2026:22:13:18 +0000] "GET / HTTP/1.1" 200 896 "-" "curl/8.18.0" "-"
172.17.0.1 - - [04/Jul/2026:22:13:19 +0000] "GET / HTTP/1.1" 200 896 "-" "curl/8.18.0" "-"
```
# Q5: Executing Commands in Running Containers:
## 1: Running the container:
### Command:
```bash
docker run -it -p 8080:80 --hostname web_server --name nginx_server nginx /bin/bash
```
## 2: Displaying the contents of the `/etc/nginx/nginx.conf` file:
### Command:
```bash
cat /etc/nginx/nginx.conf
```
### Output:
```bash
user  nginx;
worker_processes  auto;
error_log  /var/log/nginx/error.log notice;
pid        /run/nginx.pid;
events {
    worker_connections  1024;
}
...output omitted...
```
# Q6: Image Management:
## 1: Pulling the image:
### Command:
```bash
docker image pull python:3.9-alpine
```
## 2: Creating a custom tag:
### Command:
```bash
docker image tag python:3.9-alpine myproject:python-base
```
## 3: Listing images:
### Command:
```bash
docker image ls
```
### Output:
```bash
IMAGE                   ID             DISK USAGE   CONTENT SIZE
myproject:python-base   c99b6eb43b3a       80.4MB         20.4MB
mysql:latest            ad88e1c86cbf       1.28GB          288MB
nginx:latest            ec4ed8b5299e        241MB           66MB
python:3.9-alpine       c99b6eb43b3a       80.4MB         20.4MB
ubuntu:latest           b7f48194d4d8        160MB         45.3MB
```
# Q7: Container Inspection and Cleanup:
## 1: Running the containers:
### Command:
```bash
docker run -d --hostname ubuntu_container --name ubuntu_container ubuntu
docker run -d -p 8080:80 --hostname web_server --name nginx_server nginx
```
## 2: Listing containers:
### Command:
```bash
docker container ls -a
```
### Output:
```bash
CONTAINER ID   IMAGE     COMMAND                  CREATED          STATUS                      PORTS                                     NAMES
3a450f38cb00   nginx     "/docker-entrypoint."    4 seconds ago    Up 4 seconds                0.0.0.0:8080->80/tcp, [::]:8080->80/tcp   nginx_server
00f405cc6078   ubuntu    "/bin/bash"              10 seconds ago   Exited (0) 10 seconds ago                                             ubuntu_container
```
## 3: Removing the containers:
### Command:
```bash
docker container stop nginx_server
docker container rm nginx_server ubuntu_container
```
## 4: Verifying the deletion of the containers:
### Command:
```bash
docker container inspect nginx_server ubuntu_container
```
### Output:
```bash
[]
Error response from daemon: No such container: nginx_server
Error response from daemon: No such container: ubuntu_container
```
# Q8: Working with Environment Variables:
## 1: Running the container:
### Command:
```bash
docker run -d -p 3306:3306 --name sql-db-cntnr -e MYSQL_ROOT_PASSWORD=Pa$$w0rd -e MYSQL_DATABASE=main -e MYSQL_USER=joe -e MYSQL_PASSWORD=Pa$$w0rd mysql
```
## 2: Verifying the creation of the image:
### Command:
```bash
docker exec -it sql-db-cntnr mysql -u root -p
```
### Command:
```mysql
SHOW DATABASES;
```
### Output:
```mysql
+--------------------+
| Database           |
+--------------------+
| information_schema |
| main               |
| mysql              |
| performance_schema |
| sys                |
+--------------------+
```
# Q9: Image Cleanup and System Maintenance:
## 1: Removing all stopped containers:
### Command:
```bash
docker container prune -f
```
### Output:
```bash
Deleted Containers:
b5ff1b773a99e674dc23a15972cc9f2cabdad7bc92505dd95dbbc5ec8b0d730b
6485e98c5d6efcecb306eb03836c52bfa626c466a72550f1de3898d6ddbe0843
Total reclaimed space: 32.77kB
```
## 2: Removing all dangling images:
### Command:
```bash
docker image prune -f
```
### Output:
```bash
Total reclaimed space: 0B
```
## 3: Checking how much space was reclaimed:
### Command:
```bash
docker system df
```
### Output:
```bash
TYPE            TOTAL     ACTIVE    SIZE      RECLAIMABLE
Images          3         0         1.683GB   1.683GB (99%)
Containers      0         0         0B        0B
Local Volumes   3         0         614.8MB   614.8MB (100%)
Build Cache     0         0         0B        0B
```
# Q10 Real-Time Log Monitoring:
## 1: Running the container:
### Command:
```bash
docker run -d --hostname ubuntu_container --name ubuntu_container ubuntu bash -c 'while true; do date; sleep 1; done'
```
### Command:
```bash
docker container logs -f ubuntu_container
docker container logs --since 5m ubuntu_container
```
### Output:
```bash
...output omitted...
Sun Jul  5 01:01:11 UTC 2026
Sun Jul  5 01:01:12 UTC 2026
Sun Jul  5 01:01:13 UTC 2026
Sun Jul  5 01:01:14 UTC 2026
Sun Jul  5 01:01:15 UTC 2026
Sun Jul  5 01:01:16 UTC 2026
Sun Jul  5 01:01:17 UTC 2026
Sun Jul  5 01:01:18 UTC 2026
Sun Jul  5 01:01:19 UTC 2026
Sun Jul  5 01:01:20 UTC 2026
Sun Jul  5 01:01:21 UTC 2026
Sun Jul  5 01:01:22 UTC 2026
Sun Jul  5 01:01:23 UTC 2026
Sun Jul  5 01:01:24 UTC 2026
Sun Jul  5 01:01:25 UTC 2026
Sun Jul  5 01:01:26 UTC 2026
Sun Jul  5 01:01:27 UTC 2026
Sun Jul  5 01:01:28 UTC 2026
Sun Jul  5 01:01:29 UTC 2026
...output omitted...
```

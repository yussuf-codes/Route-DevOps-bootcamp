# Part 1: Dockerfile Creation
________________________________________
## Q1: Containerizing a Python Application
### 1: [Dockerfile](web_apps/flask_app/Dockerfile)
### 2: Building the image
```
docker build -t yussufcodes/flask_app:v1.0 .
```
### 3: Running the image
```
docker run -p 6000:6000 yussufcodes/flask_app:v1.0
```
### 4: Pushing the image to Docker Hub
```
docker push yussufcodes/flask_app:v1.0
```
### [Image on Docker Hub](https://hub.docker.com/r/yussufcodes/flask_app)
________________________________________
## Q2: Containerizing a Node.js Application
### 1: [Dockerfile](./web_apps/express_app/Dockerfile)

### 2: Building the image
```
docker build -t yussufcodes/express_app:v1.0 .
```
### 3: Running the image
```
docker run -p 6000:6000 yussufcodes/express_app:v1.0
```
### 4: Pushing the image to Docker Hub
```
docker push yussufcodes/express_app:v1.0
```
### [Image on Docker Hub](https://hub.docker.com/r/yussufcodes/express_app)
________________________________________
## Q3: Containerizing a Static Frontend with Nginx
### 1: [Dockerfile](./web_apps/nginx_app/Dockerfile)

### 2: Building the image
```
docker build -t yussufcodes/nginx_app:v1.0 .
```
### 3: Running the image
```
docker run -d -p 80:80 yussufcodes/nginx_app:v1.0
```
### 4: Pushing the image to Docker Hub
```
docker push yussufcodes/nginx_app:v1.0
```
### [Image on Docker Hub](https://hub.docker.com/r/yussufcodes/nginx_app)
________________________________________
## Q4: Containerizing a Java Application
### 1: [Dockerfile](./web_apps/java_app/Dockerfile)

### 2: Building the image
```
docker build -t yussufcodes/java_app:v1.0 .
```
### 3: Running the image
```
docker run -d -p 8080:8080 yussufcodes/java_app:v1.0
```
### 4: Pushing the image to Docker Hub
```
docker push yussufcodes/java_app:v1.0
```
### [Image on Docker Hub](https://hub.docker.com/r/yussufcodes/java_app)
________________________________________





























# Part 1: Docker Networking
________________________________________
# Question 6: Bridge Network Driver
## 1. Create a custom bridge network
```bash
docker network create --driver bridge --subnet=172.20.0.0/16 my-bridge-network
```
## 2. Run two containers on the network
Run the Nginx container:
```bash
docker run -d --name nginx --network my-bridge-network nginx
```
Run the Alpine container:
```bash
docker run -it --name alpine --network my-bridge-network alpine sh
```
## 3. Verify communication using container names
Inside the Alpine container:
```bash
ping nginx
```
Example output:
```text
PING nginx (172.20.0.2): 56 data bytes
64 bytes from 172.20.0.2: seq=0 ttl=64 time=0.12 ms
64 bytes from 172.20.0.2: seq=1 ttl=64 time=0.10 ms
```
## 4. Inspect the network
Command:
```bash
docker network inspect my-bridge-network
```
Example output:
```json
[
  {
    "Name": "my-bridge-network",
    "Driver": "bridge",
    "IPAM": {
      "Config": [
        {
          "Subnet": "172.20.0.0/16"
        }
      ]
    },
    "Containers": {
      "nginx": {
        "IPv4Address": "172.20.0.2/16"
      },
      "alpine": {
        "IPv4Address": "172.20.0.3/16"
      }
    }
  }
]
```
________________________________________
# Question 7: Host Network Driver
## 1. Run an Nginx container using the host network driver
```bash
docker run -d --name nginx-host --network host nginx
```
## 2. Access the Nginx service via localhost
Open a browser and visit:
```text
http://localhost
```
Or use:
```bash
curl http://localhost
```
Expected output:
```html
<!DOCTYPE html>
<html>
<head>
<title>Welcome to nginx!</title>
...
</html>
```
## 3. Why `-p` is not needed
With the **host** network driver, the container shares the host's network stack.
The host network driver allows the container to use the host's network directly, so no port mapping (`-p`) is needed. The Nginx service is accessible through `localhost` on the host machine.
________________________________________
# Question 8: None Network Driver
## 1. Run a container using the none network driver
```bash
docker run -it --name alpine-none --network none alpine sh
```
## 2. Check network interfaces inside the container
Inside the container, run:
```bash
ip addr
```
Example output:
```text
1: lo: <LOOPBACK,UP,LOWER_UP>
    inet 127.0.0.1/8 scope host lo
```
The container only has the **loopback interface** (`lo`) and no external network interface.
## 3. Attempt to ping 8.8.8.8
Run:
```bash
ping 8.8.8.8
```
Example result:
```text
ping: bad address '8.8.8.8'
```
or
```text
Network is unreachable
```
# Explanation
The **none** network driver disables networking for the container.
- The container does not receive an IP address.
- It cannot communicate with other containers or the internet.
- Only the local loopback interface is available.

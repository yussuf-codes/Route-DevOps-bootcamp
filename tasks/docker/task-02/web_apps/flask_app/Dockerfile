FROM python:latest

WORKDIR /srv/web_app/

COPY . .

RUN pip install -r requirements.txt

EXPOSE 6000

CMD [ "python", "./src/app.py" ]

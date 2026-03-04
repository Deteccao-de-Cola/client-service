//zip ./dist/dist.zip ./dist/*  && ssh root@191.252.178.226 rm -r /var/www/html/tcc.dev-zone.cloud/* && scp ./dist/dist.zip root@191.252.178.226:/var/www/html/tcc.dev-zone.cloud && ssh root@191.252.178.226 unzip /var/www/html/tcc.dev-zone.cloud/dist.zip 
export const environment = {
  production: true,
  API_URL: 'https://tcc.api.dev-zone.cloud/',
  DETECTION_STORAGE_URL: 'http://tcc.api.dev-zone.cloud/public/',

};

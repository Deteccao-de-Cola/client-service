//zip ./dist/dist.zip ./dist/*  && ssh root@76.13.238.132 rm -r /var/www/html/tcc.dev-zone.cloud/* && scp ./dist/dist.zip root@76.13.238.132:/var/www/html/tcc.dev-zone.cloud/dist && ssh root@76.13.238.132 unzip /var/www/html/tcc.dev-zone.cloud/dist/dist.zip 
export const environment = {
  production: true,
  API_URL: 'https://tcc.api.dev-zone.cloud/',
  DETECTION_STORAGE_URL: 'http://tcc.detection-service.dev-zone.cloud/public/',
  PROXY_HEATMAP_URL: 'https://tcc.api.dev-zone.cloud/proxy/heatmap/',
};

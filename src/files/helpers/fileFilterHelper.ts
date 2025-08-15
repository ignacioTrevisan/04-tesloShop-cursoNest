export const FileFilterHelper = (
  req: Express.Request,
  file: Express.Multer.File,
  callback: Function,
) => {
  if (!file) return callback(new Error('El archivo no existe'), false);
  console.log('Llego acá');
  console.log({ file });
  callback(null, true);
};

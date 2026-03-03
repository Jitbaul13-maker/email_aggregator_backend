const asynchandler = (reqhandler) => {
  return async (req, res, next) => {
    try {
      await reqhandler(req, res, next);
    } catch (err) {
      next(err);
    }
  };
};

export default asynchandler;

const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    const role = req.headers["x-role"];

    if (!role) {
      return res.status(401).json({ message: "Role missing" });
    }

    if (!allowedRoles.includes(role)) {
      return res.status(403).json({ message: "Access denied" });
    }

    next();
  };
};

export default checkRole;

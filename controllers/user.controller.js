const { User } = require("../models");

exports.signup = async (req, res) => {

    try {

        const { name, email, password, role } = req.body;

        const isExist = await User.findOne({
            where: { email }
        });

        if (isExist) {
            return res.status(400).json({
                message: "email already exist"
            });
        }

        const user = User.build({
            name,
            email,
            password,
            role
        });

        await user.save();

        return res.status(201).json({
            message: "user added successfully"
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }

};

exports.upsertUser = async (req, res) => {
  try {
    const id = req.params.id;
    const { name, email, age, role, password } = req.body;

  
    await User.upsert(
      {
        id,
        name,
        email,
        age,
        role,
        password
      },
      {
        validate: false 
      }
    );

    return res.status(200).json({
      message: "User Created Or Updated Successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

exports.getUserByEmail = async (req, res) => {
  try {
    const { email } = req.query;

    const user = await User.findOne({
      where: { email }
    });

    if (!user) {
      return res.status(404).json({
        message: "no User found"
      });
    }

    return res.status(200).json({
      User: user
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id, {
      attributes: {
        exclude: ["role"]
      }
    });

    if (!user) {
      return res.status(404).json({
        message: "no user found"
      });
    }

    return res.status(200).json(user);

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};
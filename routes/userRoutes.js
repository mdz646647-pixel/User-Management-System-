
const express = require("express");
const router = express.Router();

const User = require("../models/User");

// 1. READ ALL USERS
router.get("/", async (req, res) => {
    const users = await User.find();

    res.render("users/index", { users });
});

// 2. SHOW CREATE FORM
router.get("/new", (req, res) => {
    res.render("users/create");
});

// 3. CREATE USER
router.post("/", async (req, res) => {
    try {
        await User.create({
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        });

        res.redirect("/users");

    } catch (error) {
        res.status(400).send("Unable to create user: " + error.message);
    }
});

// 4. SHOW SINGLE USER
router.get("/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).send("User not found");
        }

        res.render("users/show", { user });

    } catch (error) {
        res.status(400).send("Invalid user ID");
    }
});

// 5. SHOW EDIT FORM
router.get("/:id/edit", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).send("User not found");
        }

        res.render("users/edit", { user });

    } catch (error) {
        res.status(400).send("Invalid user ID");
    }
});

// 6. UPDATE USER
router.post("/:id/edit", async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                email: req.body.email,
                age: req.body.age
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).send("User not found");
        }

        res.redirect("/users");

    } catch (error) {
        res.status(400).send("Unable to update user: " + error.message);
    }
});

// 7. DELETE USER
router.post("/:id/delete", async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).send("User not found");
        }

        res.redirect("/users");

    } catch (error) {
        res.status(400).send("Invalid user ID");
    }
});

module.exports = router;

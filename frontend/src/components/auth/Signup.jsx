import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../../authContext";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Link as MuiLink,
  CircularProgress,
} from "@mui/material";
import { Link } from "react-router-dom";

import logo from "../../assets/github-mark-white.svg";
import "./signup.css";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
  const { setCurrentUser } = useAuth();

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
         setError("");
      setLoading(true);

      const res = await axios.post("http://localhost:3000/signin", {
        email,
        password,
        username,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.userId);

      setCurrentUser(res.data.userId);

      window.location.href = "/";
    } catch (err) {
      console.error(err);
      setError("user already exist")
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="signup-page">
      {/* GitHub Logo */}
      <Box
        component="img"
        src={logo}
        alt="GitHub"
        className="github-logo"
      />

      {/* Heading */}
      <Typography className="signup-heading">
        Create your account
      </Typography>

      {/* Signup Card */}
      <Paper className="signup-card" elevation={0}>
        <Box
          component="form"
          onSubmit={handleSignup}
          className="signup-form"
        >
          {/* Username */}
          <Box>
            <Typography component="label" className="signup-label">
              Username
            </Typography>

            <TextField
              fullWidth
              size="small"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
              className="signup-input"
            />
          </Box>

          {/* Email */}
          <Box>
            <Typography component="label" className="signup-label">
              Email address
            </Typography>

            <TextField
              fullWidth
              size="small"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              className="signup-input"
            />
          </Box>

          {/* Password */}
          <Box>
            <Typography component="label" className="signup-label">
              Password
            </Typography>

            <TextField
              fullWidth
              size="small"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
              className="signup-input"
            />

            <Typography className="password-hint">
              Use at least 8 characters.
            </Typography>
          </Box>

          {/* Signup Button */}
          <Button
            type="submit"
            fullWidth
            disabled={loading}
            variant="contained"
            className="signup-button"
          >
            {loading ? (
              <CircularProgress size={18} className="loading-spinner" />
            ) : (
              "Create account"
            )}
          </Button>
        </Box>
      </Paper>

      {error && (
                  <Typography
                      sx={{
                          color: "#f85149",
                          fontSize: "13px",
                          marginTop: "4px",
                          }}
                      >
                      {error}
                      </Typography>
                      )}

      {/* Login Box */}
      <Box className="login-link-box">
        <Typography className="login-text">
          Already have an account?{" "}
          <MuiLink
            component={Link}
            to="/auth"
            underline="hover"
            className="login-link"
          >
            Sign in
          </MuiLink>
        </Typography>
      </Box>
    </Box>
  );
};

export default Signup;


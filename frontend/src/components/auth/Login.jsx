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
import "./login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { setCurrentUser } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
        setError("");
      setLoading(true);

      const res = await axios.post("http://localhost:3000/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.userId);

      setCurrentUser(res.data.userId);

      window.location.href = "/";
    } catch (err) {
      console.error(err);
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="login-page">

      {/* GitHub Logo */}
      <Box
        component="img"
        src={logo}
        alt="GitHub"
        className="github-logo"
      />

      {/* Heading */}
      <Typography className="login-heading">
        Sign in to GitHub
      </Typography>

      {/* Login Card */}
      <Paper className="login-card" elevation={0}>
        <Box
          component="form"
          onSubmit={handleLogin}
          className="login-form"
        >

          {/* Email */}
          <Box>
            <Typography
              component="label"
              className="login-label"
            >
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
              className="login-input"
            />
          </Box>

          {/* Password */}
          <Box>
            <Box className="password-header">

              <Typography
                component="label"
                className="login-label password-label"
              >
                Password
              </Typography>

              <MuiLink
                href="#"
                underline="hover"
                className="forgot-password"
              >
                Forgot password?
              </MuiLink>

            </Box>

            <TextField
              fullWidth
              size="small"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              className="login-input"
            />
          </Box>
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

          {/* Login Button */}
          <Button
            type="submit"
            fullWidth
            disabled={loading}
            variant="contained"
            className="login-button"
          >
            {loading ? (
              <CircularProgress
                size={18}
                className="loading-spinner"
              />
            ) : (
              "Sign in"
            )}
          </Button>

        </Box>
      </Paper>

      {/* Signup Box */}
      <Box className="signup-link-box">
        <Typography className="signup-text">
          New to GitHub?{" "}

          <MuiLink
            component={Link}
            to="/signup"
            underline="hover"
            className="signup-link"
          >
            Create an account
          </MuiLink>

        </Typography>
      </Box>

    </Box>
  );
};

export default Login;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Tabs, Tab, Button, Box, Typography, Avatar } from "@mui/material";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import StarOutlineIcon from "@mui/icons-material/StarBorder";

import "./profile.css";
import Navbar from "../Navbar";
import { useAuth } from "../../authContext";
import HeatMapProfile from "./HeatMap";

const Profile = () => {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({ username: "username" });
  const [tabValue, setTabValue] = useState(0);
  const { setCurrentUser } = useAuth();

  useEffect(() => {
    const fetchUserDetails = async () => {
      const userId = localStorage.getItem("userId");

      if (userId) {
        try {
          const response = await axios.get(
            `http://localhost:3000/getProfile/${userId}`
          );
          setUserDetails(response.data);
        } catch (err) {
          console.error("Cannot fetch user details: ", err);
        }
      }
    };
    fetchUserDetails();
  }, []);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    if (newValue === 1) {
      navigate("/repo");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setCurrentUser(null);
    window.location.href = "/auth";
  };

  return (
    <>
      <Navbar />

      {/* MUI Navigation Tabs */}
      <Box
        sx={{
          borderBottom: 1,
          borderColor: "#30363d",
          bgcolor: "#0d1117",
          px: 2,
        }}
      >
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          textColor="inherit"
          TabIndicatorProps={{
            style: { backgroundColor: "#f78166", height: "3px" },
          }}
        >
          <Tab
            icon={<MenuBookIcon sx={{ fontSize: 18 }} />}
            iconPosition="start"
            label="Overview"
            sx={{
              color: "#8b949e",
              textTransform: "none",
              fontWeight: 600,
              fontSize: "14px",
              minHeight: "48px",
              "&.Mui-selected": {
                color: "#f0f6fc",
              },
              "&:hover": {
                color: "#f0f6fc",
              },
            }}
          />
          <Tab
            icon={<StarOutlineIcon sx={{ fontSize: 18 }} />}
            iconPosition="start"
            label="Starred Repositories"
            sx={{
              color: "#8b949e",
              textTransform: "none",
              fontWeight: 600,
              fontSize: "14px",
              minHeight: "48px",
              "&.Mui-selected": {
                color: "#f0f6fc",
              },
              "&:hover": {
                color: "#f0f6fc",
              },
            }}
          />
        </Tabs>
      </Box>

      {/* Main Profile Page Body */}
      <div className="profile-page-wrapper">
        <div className="user-profile-section">
          <Avatar
            sx={{
              width: 140,
              height: 140,
              mb: 2.5,
              background: "linear-gradient(135deg, #30363d, #6e7681)",
              border: "2px solid #30363d",
              boxShadow: "0 4px 15px rgba(0, 0, 0, 0.4)",
            }}
          />

          <div className="name">
            <Typography variant="h5" component="h3" sx={{ fontWeight: 600, color: "#f0f6fc" }}>
              {userDetails.username}
            </Typography>
          </div>

          <Button
            variant="outlined"
            fullWidth
            sx={{
              mt: 1,
              mb: 2.2,
              height: "40px",
              bgcolor: "#21262d",
              color: "#f0f6fc",
              borderColor: "#30363d",
              textTransform: "none",
              fontWeight: 600,
              maxWidth: "280px",
              "&:hover": {
                bgcolor: "#30363d",
                borderColor: "#8b949e",
              },
            }}
          >
            Follow
          </Button>

          <div className="follower">
            <p>10 Followers</p>
            <p>3 Following</p>
          </div>
        </div>

        <div className="user-repo-section">
          {/* Repository cards container */}
          <HeatMapProfile/>
        </div>
      </div>

      {/* Floating Logout Button */}
      <Button
        id="logout"
        onClick={handleLogout}
        sx={{
          position: "fixed",
          bottom: { xs: "15px", sm: "30px" },
          right: { xs: "15px", sm: "30px" },
          px: 2.2,
          py: 1,
          bgcolor: "#21262d",
          color: "#f0f6fc",
          border: "1px solid #30363d",
          borderRadius: "6px",
          textTransform: "none",
          fontWeight: 600,
          fontSize: "14px",
          zIndex: 1000,
          "&:hover": {
            bgcolor: "#da3633",
            borderColor: "#f85149",
            color: "#ffffff",
          },
        }}
      >
        Logout
      </Button>
    </>
  );
};

export default Profile;
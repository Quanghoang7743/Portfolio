'use client'
import { Box, Container, Stack, Typography, Chip, Button, Grid, Card, CardContent, useTheme, useMediaQuery } from '@mui/material'
import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'
import { GitHub, LinkedIn, Email, Download,  } from '@mui/icons-material'
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import CVContact from './components/button/CV-Contact'
import ProjectWrapper from './project/project.component'

const MotionBox = motion(Box)
const MotionTypography = motion(Typography)
const MotionCard = motion(Card)

export default function Portfolio() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const skills = [
    'ReactJS', 'NextJS', 'Redux', 'Firebase', 
    'Elasticsearch', 'WebSocket', 'UI/UX Design', 
    'ReactNative', 'RestfulAPI', 'NodeJS', 'Python'
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <Box 
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #122150 20%,rgb(26, 93, 60) 50%,rgb(45, 54, 72) 100%)',
        paddingTop: { xs: '100px', md: '60px' },
        paddingBottom: '60px',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background decorative elements */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 80%, rgba(25, 166, 223, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)',
          pointerEvents: 'none'
        }}
      />
      
      <Container maxWidth="xl">
        <MotionBox
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Grid container spacing={4} alignItems="center">
            {/* Left side - Profile Image and Greeting */}
            <Grid item xs={12} md={5}>
              <MotionBox
                variants={itemVariants}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: { xs: 'center', md: 'flex-start' },
                  position: 'relative'
                }}
              >
                {/* Profile Image with modern styling */}
                <Box
                  sx={{
                    position: 'relative',
                    marginBottom: 3,
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: -10,
                      left: -10,
                      right: -10,
                      bottom: -10,
                      background: 'linear-gradient(45deg, #19A6DF, #4FC3F7, #81C784)',
                      borderRadius: '50%',
                      zIndex: -1,
                      animation: 'pulse 2s infinite'
                    }
                  }}
                >
                  <Box
                    sx={{
                      borderRadius: '50%',
                      overflow: 'hidden',
                      border: '4px solid rgba(255, 255, 255, 0.1)',
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.05)'
                      }
                    }}
                  >
                    <Image 
                      src={'/avatar.png'} 
                      alt='Hoàng Minh Quang' 
                      width={280} 
                      height={280}
                      style={{ display: 'block' }}
                    />
                  </Box>
                </Box>

                {/* Greeting with modern typography */}
                <MotionBox
                  variants={itemVariants}
                  sx={{
                    textAlign: { xs: 'center', md: 'left' },
                    position: 'relative'
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      color: '#19A6DF',
                      fontWeight: 500,
                      marginBottom: 1,
                      fontSize: { xs: '1rem', md: '1.1rem' }
                    }}
                  >
                    👋 Xin chào, tôi là
                  </Typography>
                  <Typography
                    variant="h3"
                    sx={{
                      color: '#fff',
                      fontWeight: 700,
                      background: 'linear-gradient(45deg, #19A6DF, #4FC3F7)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      fontSize: { xs: '2rem', md: '2.5rem' },
                      lineHeight: 1.2,
                      marginBottom: 1
                    }}
                  >
                    Hoàng Minh Quang
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      fontWeight: 400,
                      fontSize: { xs: '1.2rem', md: '1.4rem' }
                    }}
                  >
                    Frontend Developer
                  </Typography>
                </MotionBox>

                {/* Social Links */}
                <MotionBox
                  variants={itemVariants}
                  sx={{
                    display: 'flex',
                    gap: 2,
                    marginTop: 3
                  }}
                >
                  <Button
                    variant="outlined"
                    startIcon={<GitHub />}
                    sx={{
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                      color: '#fff',
                      '&:hover': {
                        borderColor: '#19A6DF',
                        backgroundColor: 'rgba(25, 166, 223, 0.1)'
                      }
                    }}
                  >
                    GitHub
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<PriorityHighIcon />}
                    sx={{
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                      color: '#fff',
                      '&:hover': {
                        borderColor: '#19A6DF',
                        backgroundColor: 'rgba(25, 166, 223, 0.1)'
                      }
                    }}
                  >
                    GitLab
                  </Button>
                  
                </MotionBox>
              </MotionBox>
            </Grid>

            {/* Right side - About and Skills */}
            <Grid item xs={12} md={7}>
              <MotionBox variants={itemVariants}>
                <MotionCard
                  variants={itemVariants}
                  sx={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: 3,
                    padding: 3,
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)'
                  }}
                >
                  <CardContent sx={{ padding: 0 }}>
                    <Typography
                      variant="h4"
                      sx={{
                        color: '#fff',
                        fontWeight: 600,
                        marginBottom: 3,
                        fontSize: { xs: '1.8rem', md: '2.2rem' }
                      }}
                    >
                      Về tôi
                    </Typography>
                    
                    <Typography
                      variant="body1"
                      sx={{
                        color: 'rgba(255, 255, 255, 0.9)',
                        lineHeight: 1.8,
                        fontSize: { xs: '1rem', md: '1.1rem' },
                        marginBottom: 4
                      }}
                    >
                      Tôi là một <strong style={{ color: '#19A6DF' }}>Lập trình viên Frontend Web</strong> với 
                      kinh nghiệm xây dựng và triển khai các ứng dụng web đáp ứng (responsive), 
                      hoạt động tốt trên nhiều trình duyệt. Tôi có kiến thức về thiết kế UI/UX, 
                      tối ưu hiệu năng và tích hợp API. Tôi luôn chủ động học hỏi công nghệ mới 
                      và hướng đến việc phát triển các sản phẩm mang lại trải nghiệm tốt nhất cho người dùng.
                    </Typography>

                    {/* Skills Section */}
                    <Typography
                      variant="h6"
                      sx={{
                        color: '#19A6DF',
                        fontWeight: 600,
                        marginBottom: 2
                      }}
                    >
                      Kỹ năng chuyên môn
                    </Typography>
                    
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, marginBottom: 3 }}>
                      {skills.map((skill, index) => (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1, duration: 0.3 }}
                        >
                          <Chip
                            label={skill}
                            sx={{
                              background: 'linear-gradient(45deg, #19A6DF, #4FC3F7)',
                              color: '#fff',
                              fontWeight: 500,
                              '&:hover': {
                                transform: 'translateY(-2px)',
                                boxShadow: '0 4px 12px rgba(25, 166, 223, 0.3)'
                              },
                              transition: 'all 0.3s ease'
                            }}
                          />
                        </motion.div>
                      ))}
                    </Box>

                    {/* CTA Buttons */}
                    <CVContact />
                  </CardContent>
                </MotionCard>
                    <ProjectWrapper />
              </MotionBox>
            </Grid>
          </Grid>
        </MotionBox>
      </Container>

      {/* CSS Animation for pulse effect */}
      <style jsx global>{`
        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 0.7;
          }
          50% {
            transform: scale(1.05);
            opacity: 0.4;
          }
          100% {
            transform: scale(1);
            opacity: 0.7;
          }
        }
      `}</style>
    </Box>
  )
}

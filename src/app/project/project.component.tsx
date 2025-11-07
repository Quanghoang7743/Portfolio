import { Box, Button, Grid, Stack, Typography } from '@mui/material'
import React from 'react'
import projectOwner from '../lib/project-owner.json'
import Image from 'next/image'

export default function ProjectWrapper() {
    return (
        <>
            <Stack flexDirection={"column"} pt={2} justifyContent={"center"} alignItems={"center"}>
                <Grid container spacing={2}>
                    {projectOwner.projects.map((project) => (
                        <Grid item xs={12} md={6} lg={4} key={project.name}>
                            <Box display={"flex"} flexDirection={"column"} gap={2}>
                                <Stack flexDirection={"column"} position="relative" pt={5} justifyContent={"space-between"} width="100%" gap={2}>
                                    <Typography variant="h6" fontSize={'25px'} fontWeight={600} color='#fff'>{project.name}</Typography>
                                    <Box sx={{
                                        width: "55%",
                                        background: "linear-gradient(135deg, rgba(255, 255, 255, 0.174) 0%, rgba(255,255,255,0.05) 100%)",
                                        backdropFilter: "blur(40px) saturate(180%)",
                                        WebkitBackdropFilter: "blur(20px) saturate(180%)",
                                        boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.2)",
                                        borderRadius: "10px",
                                        padding: "10px",
                                        textAlign: "center",
                                        zIndex: 10
                                    }} >
                                        <Typography variant="body1" color='#fff' width="100%">{project.description}</Typography>
                                    </Box>
                                    <Typography variant="body1" color='#fff' fontWeight={600}>{project.stack}</Typography>
                                    <Image src={project.image} alt={project.name} width={700} height={700} style={{ position: "absolute", top: 0, right: -10, bottom: 0, borderRadius: "10px" }} />
                                </Stack>
                                <Stack flexDirection={"row"} gap={2}>
                                    <Button variant="contained" href={project.link} target="_blank" sx={{
                                        width: "200px",
                                        background: 'linear-gradient(45deg, #19A6DF, #4FC3F7)',
                                        color: '#fff',
                                        fontWeight: 600,
                                        borderRadius: 2,
                                        textTransform: 'none',
                                        fontSize: '1rem',
                                        '&:hover': {
                                            background: 'linear-gradient(45deg, #1976D2, #19A6DF)',
                                            transform: 'translateY(-2px)',
                                            boxShadow: '0 8px 25px rgba(25, 166, 223, 0.4)'
                                        },
                                        transition: 'all 0.3s ease'

                                    }}>Source Code</Button>
                                    <Button variant="contained" disabled href={project.link} target="_blank" sx={{ width: "200px", background: 'linear-gradient(45deg,rgb(25, 71, 223),rgb(79, 132, 247))', }}>View Web</Button>
                                </Stack>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Stack>
        </>
    )
}

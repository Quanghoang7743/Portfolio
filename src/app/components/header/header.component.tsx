import { AppBar, Container, Stack, Typography } from '@mui/material'
import React from 'react'
import NavbarComponent from '../navbar/navbar.component'

export default function HeaderWarrper() {
  return (
    <AppBar position="sticky" color="transparent" elevation={0}>
        <Container maxWidth="xl">
            <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h6" fontWeight={600} color='#fff'>QuangH</Typography>
                {/* <NavbarComponent /> */}
            </Stack>
        </Container>
    </AppBar>
  )
}

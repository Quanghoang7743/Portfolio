import { Button, Stack } from '@mui/material'
import React from 'react'
import { Download, Email } from '@mui/icons-material'
import useCVSelectedStore, { CV_ACTIONS } from '@/app/zustand-store/select-dowload-cv'
import CVDownload from '../dialog/cv-download'

export default function CVContact() {
    const cvSelectedStore = useCVSelectedStore()

    const handleOpenDownloadCV = () => {
        cvSelectedStore.requestAction(CV_ACTIONS.SELECT_CV, {})
    }
    
    return (
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
                variant="contained"
                startIcon={<Download />}
                sx={{
                    background: 'linear-gradient(45deg, #19A6DF, #4FC3F7)',
                    color: '#fff',
                    fontWeight: 600,
                    padding: '12px 24px',
                    borderRadius: 2,
                    textTransform: 'none',
                    fontSize: '1rem',
                    '&:hover': {
                        background: 'linear-gradient(45deg, #1976D2, #19A6DF)',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 8px 25px rgba(25, 166, 223, 0.4)'
                    },
                    transition: 'all 0.3s ease'
                }}
                onClick={handleOpenDownloadCV}
            >
                Tải CV
            </Button>
            <Button
                variant="outlined"
                startIcon={<Email />}
                sx={{
                    borderColor: '#19A6DF',
                    color: '#19A6DF',
                    fontWeight: 600,
                    padding: '12px 24px',
                    borderRadius: 2,
                    textTransform: 'none',
                    fontSize: '1rem',
                    '&:hover': {
                        borderColor: '#4FC3F7',
                        backgroundColor: 'rgba(25, 166, 223, 0.1)',
                        transform: 'translateY(-2px)'
                    },
                    transition: 'all 0.3s ease'
                }}
            >
                Liên hệ
            </Button>
            <CVDownload />
        </Stack>
    )
}

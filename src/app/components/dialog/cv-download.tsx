import useCVSelectedStore, { CV_ACTIONS } from '@/app/zustand-store/select-dowload-cv'
import { Dialog, DialogContent } from '@mui/material'
import React from 'react'


export default function CVDownload() {
    const cvSelectedStore = useCVSelectedStore()
    const isOpenSelectCV = (() => {
        return !!cvSelectedStore.selected && cvSelectedStore.action === CV_ACTIONS.SELECT_CV
    })
    const handleCloseCreateUpdateDialog = () => {
        cvSelectedStore.clear()
    }
    return (
        <>
            <Dialog
                open={isOpenSelectCV()}
                onClose={handleCloseCreateUpdateDialog}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: {
                        background: "rgba(255, 255, 255, 0.1)",
                        backdropFilter: "blur(16px) saturate(180%)",
                        WebkitBackdropFilter: "blur(16px) saturate(180%)",
                        borderRadius: "16px",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
                    },
                }}
            >
                <DialogContent>
                    
                </DialogContent>
            </Dialog>
        </>
    )
}

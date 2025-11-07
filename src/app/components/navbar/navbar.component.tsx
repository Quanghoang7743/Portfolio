'use client'
import { Box, Container, Divider, Stack, Typography } from '@mui/material'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'

export const enum NAV_TYPES {
    HOME = "HOME",
    ABOUT = "ABOUT",
    CONTACT = "CONTACT",
}

const NAV_MAPPING: { type: NAV_TYPES; url: string[] }[] = [
    {
        type: NAV_TYPES.HOME,
        url: ["/"]
    },
    {
        type: NAV_TYPES.ABOUT,
        url: ["/about"]
    },
    {
        type: NAV_TYPES.CONTACT,
        url: ["/contact"]
    }
]

const NavbarComponent: React.FC = () => {
    // const auth = useAuth();
    // const currentUser = auth.user;
    const router = useRouter();
    const pathname = usePathname();

    const [value, setValue] = useState<NAV_TYPES | null>(() => {
        const nav = NAV_MAPPING.find((item) => item.url.findIndex((url) => pathname.indexOf(url) > -1) > -1);
        return nav?.type ?? null;
    });

    useEffect(() => {
        const nav = NAV_MAPPING.find((item) => item.url.findIndex((url) => pathname.indexOf(url) > -1) > -1);
        if (!!nav) {
            setValue(nav.type);
        }
    }, [pathname]);

    const isActive = (type: NAV_TYPES) => {
        return value === type;
    };

    const onClickNav = (href: string) => {
        router.push(href);
    };
    return (
        <Box sx={{
            display: "flex",
            alignItems: "center",
            gap: 3
        }}>
            <Container maxWidth="lg">
                <Stack flexDirection={"row"} justifyContent={"space-between"} height={"55px"} gap={5}>
                    <Stack
                        onClick={() => onClickNav("/")}
                        alignItems={"center"}
                        justifyContent={"center"}
                        gap={"3px"}
                        sx={{ cursor: "pointer" }}
                    >
                        <Typography
                            color={isActive(NAV_TYPES.HOME) ? "#19A6DF" : "#193e6e"}
                            component={"div"}
                            fontSize={"14px"}
                            lineHeight={"16px"}
                            fontWeight={600}
                        >
                            Trang chủ
                        </Typography>
                        {isActive(NAV_TYPES.HOME) ? (
                            <Box width={"100%"} height={"2px"} bgcolor={"#19A6DF"}></Box>
                        ): (
                            ""
                        )}
                    </Stack>
                    <Stack
                        onClick={() => onClickNav("/about")}
                        alignItems={"center"}
                        justifyContent={"center"}
                        gap={"3px"}
                        sx={{ cursor: "pointer" }}
                    >
                        <Typography
                            color={isActive(NAV_TYPES.ABOUT) ? "#19A6DF" : "#fff"}
                            component={"div"}
                            fontSize={"14px"}
                            lineHeight={"16px"}
                            fontWeight={600}
                        >
                            Về tôi
                        </Typography>
                        {isActive(NAV_TYPES.ABOUT) ? (
                            <Box width={"100%"} height={"2px"} bgcolor={"#19A6DF"}></Box>
                        ): (
                            ""
                        )}
                    </Stack>
                    
                    <Stack
                        onClick={() => onClickNav("/contact")}
                        alignItems={"center"}
                        justifyContent={"center"}
                        gap={"3px"}
                        sx={{ cursor: "pointer" }}
                    >
                        <Typography
                            color={isActive(NAV_TYPES.CONTACT) ? "#19A6DF" : "#fff"}
                            component={"div"}
                            fontSize={"14px"}
                            lineHeight={"16px"}
                            fontWeight={600}
                        >
                            Liên hệ
                        </Typography>
                        {isActive(NAV_TYPES.CONTACT) ? (
                            <Box width={"100%"} height={"2px"} bgcolor={"#19A6DF"}></Box>
                        ): (
                            ""
                        )}
                    </Stack>
                </Stack>
            </Container>

        </Box>
    )
}

export default NavbarComponent;
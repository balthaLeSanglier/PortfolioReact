import { IconButton, Stack, Typography } from "@mui/material"
import { ChevronLeft, ChevronRight } from "@mui/icons-material"
import React, { useState } from "react"
import '../styles/SkillsPanel.css'
type Props = {
    children?: React.ReactNode
    title:String
  };

const TechsPanel: React.FC<Props> = ({children, title}) => {
    const items = React.Children.toArray(children)
    const visibleItems = 5
    const [startIndex, setStartIndex] = useState(0)
    const next = () => setStartIndex((current) => current + visibleItems >= items.length ? 0 : current + visibleItems)
    const previous = () => setStartIndex((current) => current === 0 ? Math.floor((items.length - 1) / visibleItems) * visibleItems : Math.max(0, current - visibleItems))
    const displayedItems = items.slice(startIndex, startIndex + visibleItems)

    return (
            <Stack className="SkillsPanel" spacing={2} direction="column" alignItems={"center"} flex={1}>
            <Typography variant="body3">{title}</Typography>
            {displayedItems}
            {items.length > visibleItems && (
                <Stack direction="row" justifyContent="center" alignItems="center" spacing={1}>
                    <IconButton aria-label={`Technologies précédentes : ${title}`} onClick={previous} size="small">
                        <ChevronLeft />
                    </IconButton>
                    <Typography variant="caption" color="text.secondary">{startIndex + 1}–{Math.min(startIndex + visibleItems, items.length)} / {items.length}</Typography>
                    <IconButton aria-label={`Technologies suivantes : ${title}`} onClick={next} size="small">
                        <ChevronRight />
                    </IconButton>
                </Stack>
            )}
            </Stack>
    )
}

export default TechsPanel;

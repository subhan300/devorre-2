import React from 'react';
import { Badge } from './ui/badge';
import { Typography } from './ui/Typography';
import { cn } from '@/lib/utils';

const PageHeaderTitle = ({title,description,badge,classDescription,classTitle,titleAttr,descriptionAttr,badgeAttr}:any) => {
    return (
        <div className="space-y-[4px]">
            {badge && <Badge variant="linear" data-sanity={badgeAttr}>
               {badge}
            </Badge>}
            <Typography data-sanity={titleAttr} variant="h1" className={cn(" mt-[0px] text-[32px] md:text-[44px] text-center  dark:text-black animate-fade-up",classTitle)}>{title}</Typography>
            <Typography data-sanity={descriptionAttr} variant={"h8"} color="muted" className={cn("text-center max-w-[900px] font-[400] ",classDescription)}>
                {description}
            </Typography>
        </div>
    );
}

export default PageHeaderTitle;

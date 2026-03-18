import {Button, Tooltip, TooltipTrigger, TooltipContent} from 'kinu';

export function Demo() {
  return (
    <div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap'}}>
      <Tooltip>
        <TooltipTrigger>
          <Button size="icon">💾</Button>
        </TooltipTrigger>
        <TooltipContent>Save</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger>
          <Button size="icon" variant="destructive">
            🗑
          </Button>
        </TooltipTrigger>
        <TooltipContent>Delete</TooltipContent>
      </Tooltip>
    </div>
  );
}

export const code = `<Tooltip>
  <TooltipTrigger>
    <Button size="icon">💾</Button>
  </TooltipTrigger>
  <TooltipContent>Save</TooltipContent>
</Tooltip>`;

export default {Demo, code};

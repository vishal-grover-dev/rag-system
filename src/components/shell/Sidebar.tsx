import { Card } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";

export function Sidebar() {
  return (
    <aside aria-label='Indexing sidebar' className='flex flex-col gap-4'>
      <Card className='p-4' variant='subtle'>
        <h2 className='text-base font-semibold text-neutral-800'>Add Sources</h2>
        <p className='text-sm text-neutral-600 mt-1'>Upload files or crawl a website.</p>
        <form className='mt-4 flex flex-col gap-3' aria-label='Add sources form'>
          <div className='flex items-center gap-2'>
            <Input aria-label='Website URL' placeholder='https://example.com' className='flex-1' />
            <Button type='button' variant='primary'>Start crawl</Button>
          </div>
          <div className='flex items-center gap-2'>
            <Input aria-label='Choose file' type='file' className='flex-1' />
            <Button type='button' variant='accent'>Upload</Button>
          </div>
        </form>
      </Card>

      <Card className='p-4' variant='inset'>
        <h3 className='text-sm font-semibold text-neutral-800'>Status</h3>
        <ul className='mt-2 space-y-1 text-sm text-neutral-600' aria-live='polite'>
          <li>No active jobs</li>
        </ul>
      </Card>
    </aside>
  );
}



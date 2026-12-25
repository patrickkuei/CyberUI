import { StrictMode, useState, type ReactNode } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Drawer from './Drawer';
import Modal from './Modal';

// Modal and Drawer both claim aria-modal, so they share one contract: Tab
// stays inside, and focus goes back to the opener however the dialog closes.

const DIALOGS = {
  Modal: (props: { isOpen: boolean; onClose: () => void; children: ReactNode }) => (
    <Modal {...props} title="Uplink" />
  ),
  Drawer: (props: { isOpen: boolean; onClose: () => void; children: ReactNode }) => (
    <Drawer {...props} title="Uplink" />
  ),
};

/** Presses Tab. Returns true when the dialog moved focus itself, false when it left the move to the browser. */
function tab(shiftKey = false): boolean {
  return !fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Tab', shiftKey });
}

function settle() {
  act(() => {
    vi.advanceTimersByTime(2000);
  });
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe.each(Object.entries(DIALOGS))('%s keyboard focus (#123)', (_name, Dialog) => {
  function open(children: ReactNode) {
    render(
      <>
        <button>before</button>
        <Dialog isOpen onClose={() => {}}>
          {children}
        </Dialog>
        <button>after</button>
      </>
    );
    settle();
    return {
      dialog: screen.getByRole('dialog'),
      close: screen.getByRole('button', { name: /^Close (modal|drawer)$/ }),
    };
  }

  it('wraps Tab from the last control to the first', () => {
    const { close } = open(<a href="#one">one</a>);
    screen.getByRole('link', { name: 'one' }).focus();
    expect(tab()).toBe(true);
    expect(close).toHaveFocus();
  });

  it('wraps Shift+Tab from the first control, and from the panel itself, to the last', () => {
    const { dialog, close } = open(<a href="#one">one</a>);
    const link = screen.getByRole('link', { name: 'one' });
    close.focus();
    tab(true);
    expect(link).toHaveFocus();
    dialog.focus();
    tab(true);
    expect(link).toHaveFocus();
  });

  it('leaves Tab between two controls inside to the browser', () => {
    const { close } = open(<a href="#one">one</a>);
    close.focus();
    expect(tab()).toBe(false);
  });

  it('brings focus back in when it is on the page behind', () => {
    const { close } = open(<a href="#one">one</a>);
    screen.getByText('after').focus();
    tab();
    expect(close).toHaveFocus();
  });

  it('skips controls Tab cannot reach when it looks for the last one', () => {
    const { close } = open(
      <>
        <button>reachable</button>
        <button disabled>disabled</button>
        <button tabIndex={-1}>programmatic</button>
        <button style={{ display: 'none' }}>undrawn</button>
        <div hidden>
          <button>in a hidden block</button>
        </div>
      </>
    );
    screen.getByText('reachable').focus();
    tab();
    expect(close).toHaveFocus();
  });

  it('treats a radio group as one stop, at its checked radio', () => {
    const { close } = open(
      <>
        <input type="radio" name="mode" aria-label="a" defaultChecked />
        <input type="radio" name="mode" aria-label="b" />
      </>
    );
    screen.getByRole('radio', { name: 'a' }).focus();
    tab();
    expect(close).toHaveFocus();
  });

  it('leaves Tab alone when a control inside already handled it', () => {
    open(<textarea aria-label="code" onKeyDown={(e) => e.key === 'Tab' && e.preventDefault()} />);
    const code = screen.getByRole('textbox', { name: 'code' });
    code.focus();
    tab();
    expect(code).toHaveFocus();
  });

  it('leaves focus in a menu drawn over the dialog alone', () => {
    open(<a href="#one">one</a>);
    const menu = document.createElement('div');
    menu.innerHTML = '<button>item</button>';
    menu.setAttribute('role', 'menu');
    document.body.append(menu);
    const item = menu.querySelector('button')!;
    item.focus();
    expect(tab()).toBe(false);
    expect(item).toHaveFocus();
    menu.remove();
  });

  it('stops trapping once closed', () => {
    const view = render(
      <Dialog isOpen onClose={() => {}}>
        body
      </Dialog>
    );
    settle();
    view.rerender(
      <>
        <Dialog isOpen={false} onClose={() => {}}>
          body
        </Dialog>
      </>
    );
    expect(tab()).toBe(false);
  });
});

describe('nested dialogs', () => {
  it('only the dialog on top traps Tab', () => {
    render(
      <>
        <Drawer isOpen onClose={() => {}} ariaLabel="below">
          <button>below</button>
        </Drawer>
        <Modal isOpen onClose={() => {}} title="Above" showCloseButton={false}>
          <button>first</button>
          <button>last</button>
        </Modal>
      </>
    );
    settle();
    screen.getByText('last').focus();
    tab();
    expect(screen.getByText('first')).toHaveFocus();
  });
});

describe.each(Object.entries(DIALOGS))('%s focus restore when the parent closes it (#130)', (_name, Dialog) => {
  function Page({ unmount }: { unmount: boolean }) {
    const [open, setOpen] = useState(false);
    const dialog = (
      <Dialog isOpen={open} onClose={() => setOpen(false)}>
        <button onClick={() => setOpen(false)}>Done</button>
      </Dialog>
    );
    return (
      <>
        <button onClick={() => setOpen(true)}>opener</button>
        {(open || !unmount) && dialog}
      </>
    );
  }

  it.each([
    ['sets isOpen to false', false],
    ['unmounts it', true],
  ])('goes back to the opener when the parent %s', async (_how, unmount) => {
    render(
      <StrictMode>
        <Page unmount={unmount} />
      </StrictMode>
    );
    const opener = screen.getByText('opener');
    opener.focus();
    fireEvent.keyDown(opener, { key: 'Enter' });
    fireEvent.click(opener);
    settle();
    const done = screen.getByText('Done');
    done.focus();
    fireEvent.keyDown(done, { key: 'Enter' });
    await act(async () => {
      fireEvent.click(done);
    });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(opener).toHaveFocus();
  });
});

describe('mounted already open in StrictMode', () => {
  it('Modal finishes opening instead of staying at zero opacity', () => {
    render(
      <StrictMode>
        <Modal isOpen onClose={() => {}} title="Uplink">
          <p>payload</p>
        </Modal>
      </StrictMode>
    );
    settle();
    expect(screen.getByText('payload').parentElement).toHaveClass('opacity-100');
    expect(screen.getByRole('dialog')).toHaveFocus();
  });
});

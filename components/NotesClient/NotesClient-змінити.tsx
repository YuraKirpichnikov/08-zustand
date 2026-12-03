// У твоєму NotesClient: видали модалку, NoteForm усередині неї,
// useState(isModalOpen), openModal/closeModal та імпорт Modal.
// Кнопку "Create note +" заміни на це посилання:

import Link from 'next/link';

<Link href="/notes/action/create" className={css.button}>
  Create note +
</Link>

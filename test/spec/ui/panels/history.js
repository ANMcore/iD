import { select as d3_select } from 'd3-selection';
import { uiPanelHistory } from '../../../../modules/ui/panels/history';

describe('iD.uiPanelHistory', () => {
    /** renders the history panel while a note with the given comment is selected */
    function renderNote(comment) {
        const note = new iD.osmNote({ id: 1, loc: [0, 0], comments: [comment] });
        const map = { on: () => map };
        const context = {
            selectedNoteID: () => note.id,
            connection: () => ({
                getNote: () => note,
                noteURL: () => 'https://www.openstreetmap.org/note/1',
                userURL: user => `https://www.openstreetmap.org/user/${user}`
            }),
            map: () => map,
            on: () => context
        };

        const selection = d3_select(document.createElement('div'));
        selection.call(uiPanelHistory(context));
        return selection;
    }

    it('links to the profile of the user who created a note', () => {
        const selection = renderNote({ action: 'opened', uid: 1, user: 'bot' });
        expect(selection.select('.user-name').text()).toBe('bot');
        expect(selection.select('.user-osm-link').attr('href')).toBe('https://www.openstreetmap.org/user/bot');
    });

    it('shows "anonymous" for notes created without an account', () => {
        const selection = renderNote({ action: 'opened', date: '2021-01-15 12:00:00 UTC' });
        const createdBy = selection.select('ul > li:last-child');
        expect(createdBy.text()).toContain('anonymous');
        expect(createdBy.text()).not.toContain('unknown');
        expect(createdBy.selectAll('a').empty()).toBe(true);
    });
});

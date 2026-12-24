import { LightningElement, api, wire } from 'lwc';
import { gql, graphql, refreshGraphQL } from 'lightning/uiGraphQLApi';
import { NavigationMixin } from 'lightning/navigation';
import OPPORTUNITY from '@salesforce/schema/Opportunity';
import STAGE from '@salesforce/schema/Opportunity.StageName';
import AMOUNT from '@salesforce/schema/Opportunity.Amount';
import NEXT_STEP from '@salesforce/schema/Opportunity.NextStep';

// Salesforce does the data: a GraphQL wire (no Apex), a standard edit form and navigation.
// Silica does the surface. There is nothing to import for it: the tags are enough.
export default class OpportunityDesk extends NavigationMixin(LightningElement) {
    /** liquid | frost: chosen by whoever places the component, in Lightning App Builder. */
    @api look = 'liquid';
    /** Let the people using the page switch the look themselves. Off by default. */
    @api showLookSwitch = false;

    objectApiName = OPPORTUNITY;
    fields = { stage: STAGE, amount: AMOUNT, nextStep: NEXT_STEP };

    looks = [
        { label: 'Liquid', value: 'liquid' },
        { label: 'Frost', value: 'frost' }
    ];
    columns = [
        { label: 'Opportunity', fieldName: 'Name', sortable: true },
        { label: 'Account', fieldName: 'Account', sortable: true },
        {
            label: 'Stage',
            fieldName: 'Stage',
            type: 'badge',
            variants: { Prospecting: 'neutral', 'Negotiation/Review': 'warning', 'Proposal/Price Quote': 'info' }
        },
        { label: 'Amount', fieldName: 'Amount', type: 'currency', sortable: true }
    ];

    pickedLook;
    rows = [];
    term = '';
    emptyMessage = 'No open deals match';
    saving = false;
    recordId;
    recordName;
    graphqlResult;

    @wire(graphql, {
        query: gql`
            query openDeals {
                uiapi {
                    query {
                        Opportunity(
                            first: 200
                            where: { IsClosed: { eq: false }, Amount: { gt: 0 } }
                            orderBy: { Amount: { order: DESC } }
                        ) {
                            edges {
                                node {
                                    Id
                                    Name { value }
                                    StageName { value displayValue }
                                    Amount { value }
                                    Probability { value }
                                    Account { Name { value } }
                                }
                            }
                        }
                    }
                }
            }
        `
    })
    wiredDeals(result) {
        this.graphqlResult = result;
        if (result.data) {
            // flatten the records into plain rows for the table
            this.rows = result.data.uiapi.query.Opportunity.edges.map(({ node }) => ({
                Id: node.Id,
                Name: node.Name.value,
                Account: node.Account?.Name.value,
                Stage: node.StageName.displayValue || node.StageName.value,
                Amount: node.Amount.value,
                Probability: node.Probability.value
            }));
        } else if (result.errors) {
            this.emptyMessage = 'Deals could not be loaded';
        }
    }

    get currentLook() {
        return this.pickedLook || this.look;
    }

    get visibleRows() {
        const term = this.term.toLowerCase();
        return term ? this.rows.filter((r) => `${r.Name} ${r.Account || ''}`.toLowerCase().includes(term)) : this.rows;
    }
    get count() {
        return this.visibleRows.length;
    }
    get total() {
        return this.visibleRows.reduce((sum, r) => sum + r.Amount, 0);
    }
    get weighted() {
        return this.visibleRows.reduce((sum, r) => sum + (r.Amount * (r.Probability || 0)) / 100, 0);
    }
    get deskClass() {
        return this.recordId ? 'desk desk--editing' : 'desk';
    }
    get saveLabel() {
        return this.saving ? 'Saving' : 'Save';
    }

    handleLook(event) {
        this.pickedLook = event.detail.value;
    }
    handleTerm(event) {
        this.term = event.detail.term;
    }

    // Silica event in, Salesforce form out
    handleRowClick(event) {
        const { Id, Name } = event.detail.row;
        this.recordId = Id;
        this.recordName = Name;
        this.saving = false;
    }
    closeEditor() {
        this.saving = false;
        this.recordId = undefined;
    }

    // the Silica button submits the standard form, which checks field access and validation rules
    handleSave() {
        this.saving = true;
        this.template.querySelector('lightning-record-edit-form').submit();
    }
    async handleSaved() {
        const title = `${this.recordName} saved`;
        this.closeEditor();
        this.template.querySelector('c-silica-toast').show({ title, variant: 'success' });
        await refreshGraphQL(this.graphqlResult);
    }
    handleError() {
        this.saving = false; // lightning-messages shows the reason
    }

    openRecord() {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: { recordId: this.recordId, objectApiName: 'Opportunity', actionName: 'view' }
        });
    }
}

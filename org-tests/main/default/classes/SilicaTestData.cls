/** Org tests only: real records, returned the way a team's own controllers would return them. */
public with sharing class SilicaTestData {
    @AuraEnabled(cacheable=true)
    public static List<Map<String, Object>> products() {
        List<Map<String, Object>> rows = new List<Map<String, Object>>();
        for (PricebookEntry e : [
            SELECT UnitPrice, Product2Id, Product2.Name, Product2.ProductCode, Product2.Family, Product2.DisplayUrl
            FROM PricebookEntry
            WHERE Pricebook2.IsStandard = TRUE AND IsActive = TRUE
            WITH USER_MODE
            ORDER BY Product2.Name
            LIMIT 200
        ]) {
            rows.add(new Map<String, Object>{
                'id' => e.Product2Id, 'name' => e.Product2.Name, 'sku' => e.Product2.ProductCode, 'family' => e.Product2.Family,
                'imageUrl' => e.Product2.DisplayUrl, 'price' => e.UnitPrice, 'currencyCode' => 'USD'
            });
        }
        return rows;
    }
    @AuraEnabled(cacheable=true)
    public static List<Opportunity> deals() {
        return [
            SELECT Id, Name, StageName, Amount, Probability, CloseDate, CreatedDate, IsClosed, IsWon, Account.Name
            FROM Opportunity WITH USER_MODE ORDER BY CloseDate DESC LIMIT 200
        ];
    }
    @AuraEnabled(cacheable=true)
    public static List<Case> cases() {
        return [
            SELECT Id, CaseNumber, Subject, Description, Status, Priority, Origin, CreatedDate, ClosedDate, SuppliedName, Contact.Name, Account.Name
            FROM Case WITH USER_MODE ORDER BY CreatedDate DESC LIMIT 50
        ];
    }
    @AuraEnabled(cacheable=true)
    public static List<Map<String, Object>> messages(Id caseId) {
        List<Map<String, Object>> rows = new List<Map<String, Object>>();
        for (CaseComment c : [SELECT Id, CommentBody, IsPublished, CreatedDate, CreatedBy.Name FROM CaseComment WHERE ParentId = :caseId WITH USER_MODE ORDER BY CreatedDate]) {
            rows.add(new Map<String, Object>{
                'id' => c.Id, 'author' => c.CreatedBy.Name, 'from' => 'agent', 'channel' => 'email', 'internal' => !c.IsPublished,
                'timestamp' => c.CreatedDate, 'text' => c.CommentBody
            });
        }
        return rows;
    }
    @AuraEnabled
    public static void addMessage(Id caseId, String body, Boolean internal) {
        insert as user new CaseComment(ParentId = caseId, CommentBody = body, IsPublished = !internal);
    }
    /** Read-only data in any shape, exactly as a wire hands it over. */
    @AuraEnabled(cacheable=true)
    public static Object fixture(String json) {
        return System.JSON.deserializeUntyped(json);
    }
}

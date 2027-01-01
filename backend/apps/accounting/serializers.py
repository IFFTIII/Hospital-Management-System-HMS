from decimal import Decimal

from django.db import transaction
from rest_framework import serializers

from .constants import AccountType, JournalStatus
from .models import (
    Account, AccountingPeriod, AccountingAuditLog, BankReconciliation,
    CashBankAccount, CashBankTransaction, JournalEntry, JournalLine,
)


class AccountSerializer(serializers.ModelSerializer):
    class Meta:
        model = Account
        fields = "__all__"
        read_only_fields = ("id", "created_at", "updated_at")

    def validate(self, attrs):
        parent = attrs.get("parent", getattr(self.instance, "parent", None))
        account_type = attrs.get("account_type", getattr(self.instance, "account_type", None))
        if parent and account_type and parent.account_type != account_type:
            raise serializers.ValidationError({"parent": "Parent and child account types must match."})
        return attrs


class AccountingPeriodSerializer(serializers.ModelSerializer):
    class Meta:
        model = AccountingPeriod
        fields = "__all__"
        read_only_fields = ("id", "closed_at", "closed_by", "created_at", "updated_at")

    def validate(self, attrs):
        start = attrs.get("start_date", getattr(self.instance, "start_date", None))
        end = attrs.get("end_date", getattr(self.instance, "end_date", None))
        if start and end and end < start:
            raise serializers.ValidationError({"end_date": "End date must be on or after start date."})
        return attrs


class JournalLineSerializer(serializers.ModelSerializer):
    account_name = serializers.CharField(source="account.name", read_only=True)
    account_code = serializers.CharField(source="account.code", read_only=True)

    class Meta:
        model = JournalLine
        fields = ("id", "account", "account_name", "account_code", "description", "debit", "credit")
        read_only_fields = ("id",)


class JournalEntrySerializer(serializers.ModelSerializer):
    lines = JournalLineSerializer(many=True)
    total_debit = serializers.SerializerMethodField()
    total_credit = serializers.SerializerMethodField()

    class Meta:
        model = JournalEntry
        fields = ("id", "entry_number", "entry_date", "description", "reference", "status",
                  "period", "created_by", "posted_by", "posted_at", "lines",
                  "total_debit", "total_credit", "created_at", "updated_at")
        read_only_fields = ("id", "entry_number", "status", "created_by", "posted_by",
                            "posted_at", "created_at", "updated_at")

    def get_total_debit(self, obj):
        return sum((line.debit for line in obj.lines.all()), Decimal("0.00"))

    def get_total_credit(self, obj):
        return sum((line.credit for line in obj.lines.all()), Decimal("0.00"))

    def validate(self, attrs):
        lines = attrs.get("lines")
        if lines is not None:
            if len(lines) < 2:
                raise serializers.ValidationError({"lines": "A journal requires at least two lines."})
            debit = sum((line["debit"] for line in lines), Decimal("0.00"))
            credit = sum((line["credit"] for line in lines), Decimal("0.00"))
            if debit != credit:
                raise serializers.ValidationError({"lines": "Total debit must equal total credit."})
            if debit <= 0:
                raise serializers.ValidationError({"lines": "Journal total must be greater than zero."})
        return attrs

    @transaction.atomic
    def create(self, validated_data):
        lines = validated_data.pop("lines")
        journal = JournalEntry.objects.create(**validated_data)
        JournalLine.objects.bulk_create([JournalLine(journal=journal, **line) for line in lines])
        return journal

    @transaction.atomic
    def update(self, instance, validated_data):
        if instance.status != JournalStatus.DRAFT:
            raise serializers.ValidationError("Only draft journals can be edited.")
        lines = validated_data.pop("lines", None)
        for key, value in validated_data.items():
            setattr(instance, key, value)
        instance.save()
        if lines is not None:
            instance.lines.all().delete()
            JournalLine.objects.bulk_create([JournalLine(journal=instance, **line) for line in lines])
        return instance


class CashBankAccountSerializer(serializers.ModelSerializer):
    class Meta:
        model = CashBankAccount
        fields = "__all__"
        read_only_fields = ("id", "created_at", "updated_at")


class CashBankTransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = CashBankTransaction
        fields = "__all__"
        read_only_fields = ("id", "journal", "reconciled", "created_at", "updated_at")


class BankReconciliationSerializer(serializers.ModelSerializer):
    class Meta:
        model = BankReconciliation
        fields = "__all__"
        read_only_fields = ("id", "difference", "status", "completed_by", "completed_at",
                            "created_at", "updated_at")


class AccountingAuditLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = AccountingAuditLog
        fields = "__all__"
        read_only_fields = ("id", "created_at")

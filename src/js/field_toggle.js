// field_toggle.js: a "Show more / Show less" button for the Field panel. "Less" hides the
// rarely used conditions; any condition that is switched on stays visible regardless, so a
// hidden button can never be silently affecting the calc. The choice is remembered.
$(function () {
	// One input per row/block is enough to find it; its row (or block, above the table) is hidden.
	var EXTRA_IDS = [
		"magicroom", "gravity",
		"steelsurgeL", "vinelashL", "cannonadeL",
		"leechSeedL", "nightmareL", "saltCureL", "foresightL", "chargeL",
		"flowerGiftL", "powerTrickL", "steelySpiritL", "friendGuardL",
		"StatBoostL", "batteryL", "powerSpotL"
	];
	var KEY = "fieldShowMore";
	var $table = $("table.field").first();
	if (!$table.length) return;

	var $extras = $();
	for (var i = 0; i < EXTRA_IDS.length; i++) {
		var $input = $("#" + EXTRA_IDS[i]);
		if (!$input.length) continue;
		var $row = $input.closest("tr");
		if (!$row.length || !$row.closest("table.field").length) {
			// Outside the table: the block that holds this input
			$row = $input.closest(".field-info > div, .field-info > span");
		}
		$extras = $extras.add($row.addClass("field-extra"));
	}

	var $button = $('<button type="button" class="btn btn-xxwide field-more-btn"></button>');
	$("<tr class='field-more-row'><td colspan='2'></td></tr>").find("td").append($button).end()
		.insertBefore($("#exportL").closest("tr"));

	var showMore = false;
	try {
		showMore = localStorage.getItem(KEY) === "1";
	} catch (e) {}

	function isActive($el) {
		var active = false;
		$el.find("input").each(function () {
			// Radio groups such as Spikes count as active unless the "0" option is chosen
			if (this.type === "checkbox" && this.checked) active = true;
			if (this.type === "radio" && this.checked && this.value !== "0") active = true;
		});
		return active;
	}

	// Rows are only re-hidden here (on load and on the button), never by a change, so switching a
	// condition off doesn't make its row vanish under the cursor.
	function update() {
		$extras.each(function () {
			var $el = $(this);
			$el.toggleClass("field-collapsed", !showMore && !isActive($el));
		});
		$button.text(showMore ? "Show less ▴" : "Show more ▾")
			.attr("aria-expanded", showMore ? "true" : "false");
	}

	$button.on("click", function () {
		showMore = !showMore;
		try {
			localStorage.setItem(KEY, showMore ? "1" : "0");
		} catch (e) {}
		update();
	});
	// Something switched on while collapsed (e.g. set by the calc itself) is revealed
	$(".field-info").on("change", function () {
		$extras.filter(".field-collapsed").each(function () {
			if (isActive($(this))) $(this).removeClass("field-collapsed");
		});
	});
	update();
});
